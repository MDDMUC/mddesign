/* Records each chapter that fills enough of the screen, and link clicks.
   The open itself is stored when /blackwave is requested. */
(function () {
  var params = new URLSearchParams(location.search)
  if (params.get('track') === '0') return
  var ref = (params.get('ref') || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40)
  var sid = (params.get('sid') || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40)
  try {
    if (!/^[a-zA-Z0-9_-]{8,40}$/.test(sid)) sid = sessionStorage.getItem('bw-sid') || ''
    if (!/^[a-zA-Z0-9_-]{8,40}$/.test(sid)) {
      sid = Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10)
    }
    sessionStorage.setItem('bw-sid', sid)
  } catch (e) {
    if (!/^[a-zA-Z0-9_-]{8,40}$/.test(sid)) sid = 'anon' + Date.now().toString(36)
  }

  var seen = {}
  function send(kind, id) {
    if (!id || seen[kind + ':' + id]) return
    seen[kind + ':' + id] = 1
    var body = JSON.stringify({ sid: sid, kind: kind, id: id, ref: ref })
    try {
      if (navigator.sendBeacon) {
        var blob = new Blob([body], { type: 'application/json' })
        if (navigator.sendBeacon('/api/blackwave', blob)) return
      }
    } catch (e) {}
    fetch('/api/blackwave', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: body,
      keepalive: true,
    }).catch(function () {})
  }

  var skip = { close: 1, 'outlook-out': 1, places: 1 }
  var sections = document.querySelectorAll('section[id]')
  if ('IntersectionObserver' in window) {
    /* Ratio is measured against the section, so a chapter taller than
       the screen could never reach 0.4. Measure the visible slice instead. */
    var watch = new IntersectionObserver(
      function (entries) {
        var view = window.innerHeight || 1
        for (var i = 0; i < entries.length; i++) {
          var entry = entries[i]
          if (!entry.isIntersecting || skip[entry.target.id]) continue
          var height = entry.boundingClientRect.height
          var need = Math.min(height, view) * 0.4
          if (entry.intersectionRect.height >= need) send('section', entry.target.id)
        }
      },
      { threshold: [0, 0.1, 0.25, 0.4, 0.6, 0.9] },
    )
    for (var s = 0; s < sections.length; s++) watch.observe(sections[s])
  }

  document.addEventListener('click', function (event) {
    var node = event.target
    if (!node || !node.closest) return
    var link = node.closest('a[href]')
    if (!link) return
    var href = link.getAttribute('href') || ''
    var label = link.getAttribute('aria-label') || ''
    var id = label || href
    if (href.charAt(0) === '#') id = href.slice(1)
    send('click', id.slice(0, 120))
  })
})()
