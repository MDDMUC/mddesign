(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var pager = document.getElementById("pager");
  var index = 0;

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function show(next) {
    if (next < 0 || next >= slides.length || next === index && slides[index].classList.contains("is-on")) {
      if (next === index) slides[index].classList.add("is-on");
      return;
    }
    slides[index].classList.remove("is-on");
    index = next;
    slides[index].classList.add("is-on");
    pager.textContent = pad(index + 1) + "  /  " + pad(slides.length);
    var stage = document.getElementById("stage");
    stage.classList.toggle("field-off", index > 0);
    stage.classList.toggle("gold-on", index >= 2 && slides[index].dataset.gold !== "off");
    stage.dataset.theme = slides[index].dataset.theme || "";
    history.replaceState(null, "", "#s=" + (index + 1));
  }

  var fromHash = /^#s=(\d+)/.exec(location.hash);
  if (fromHash) {
    var n = parseInt(fromHash[1], 10) - 1;
    if (n >= 0 && n < slides.length) index = n;
  }
  slides[index].classList.add("is-on");
  pager.textContent = pad(index + 1) + "  /  " + pad(slides.length);
  var stage = document.getElementById("stage");
  stage.classList.toggle("field-off", index > 0);
  stage.classList.toggle("gold-on", index >= 2 && slides[index].dataset.gold !== "off");
  stage.dataset.theme = slides[index].dataset.theme || "";

  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight" || event.key === "PageDown" || event.key === " ") {
      event.preventDefault();
      show(index + 1);
    } else if (event.key === "ArrowLeft" || event.key === "PageUp" || event.key === "Backspace") {
      event.preventDefault();
      show(index - 1);
    } else if (event.key === "Home") {
      show(0);
    } else if (event.key === "End") {
      show(slides.length - 1);
    }
  });
})();
