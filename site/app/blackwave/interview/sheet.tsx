import styles from './page.module.css'

const copy = {
  en: {
    kicker: 'Friday 4 Dec · 10:00 CET · 30–40 min · Peter Zeckai · Teams',
    title: 'What he is scoring.',
    motivationTitle: 'Motivation',
    proofTitle: 'Proof',
    logisticsTitle: 'Logistics',
    payTitle: 'Pay',
    mannerTitle: 'How you come across',
    leaveTitle: 'Leave out',
    proofLead: 'One story, about a minute. If he asks for a second, use the next bullet.',
    proofNote:
      'If he asks what you are doing now: I have been running client work through my own studio the whole time. That is the current practice. Name Martin Drexler Design. Skip GHOSTSignal. Do not open with how long you have been registered as unemployed. A number only if he asks, and only after the studio sentence. Do not say money. Do not say you are exploring.',
    logisticsNote: 'Do not invent a date or a status.',
    payNote: 'Do not open with 62.000 €. No speech.',
    motivation: [
      {
        cue: 'Why: ownership on one product, in this field.',
        say: 'I have been the only designer for my own clients. I want that ownership inside one company, on one product — making it understood by customers, wanted by candidates, and believed by investors.',
      },
      {
        cue: 'Sole designer. Decks, datasheets, and a system other teams can use.',
        say: 'I want to be the sole designer who builds the decks, the datasheets, and a system the rest of the team can use without waiting for me.',
      },
      {
        cue: 'The public face is behind the engineering. On a growing company, that work shows.',
        say: 'From the outside, the public face is behind the engineering, and on a company that is growing, closing that gap is work people will actually see.',
      },
      {
        cue: 'Last: the new space race. Space Force already.',
        say: 'This is the new space race, and I want to be in the room for it.',
      },
    ],
    proof: [
      'CEPRES. Investors had to understand a private-markets product. I designed the product communication and how the company explained it. Six Private Equity Wire awards. Client work, not a job there.',
      'Space Force. Design lead, 2021–2024, recruiting and brand for U.S. Space Force and the U.S. Air Force.',
      'Why now: I have been the only designer for my own clients. I want that ownership inside one company, on one product.',
    ],
    logistics: [
      'Hybrid in Taufkirchen works.',
      'Start after a short handover. Ask what date they are hiring toward. If he wants a date: earliest real week. Weeks, not months.',
      'If he asks whether you can work in Germany: the legal fact, one line.',
      'If he asks why you are here: My family is here. That is why I came, and that is why I am staying. Then back to the seat.',
    ],
    pay: [
      'Only if he asks: 75.000 € gross.',
      'Band in your head: 70–80.',
      'If the form comes up: that was the form. 75.000 € is the number.',
    ],
    manner: [
      'Glance at the bold line. Do not read the small sentence aloud.',
      'Short, specific, calm. Answer, then stop.',
      'Let him lead the open part. If he hands it over: the page is the argument. Ask where the sales and investor material falls short.',
      'Your questions: sole designer or a small team? What does U.S. production change for this seat? Who is next, and when do I hear back?',
    ],
    leave: [
      'Your father’s death, unless he asks why you came. One sentence, then the work.',
      'A plan to return to the U.S., other options, other offers, or that you are not in a rush.',
      'Your partner. Family is the stay line.',
    ],
  },
  de: {
    kicker: 'Freitag 4. Dez · 10:00 CET · 30–40 Min · Peter Zeckai · Teams',
    title: 'Worauf er achtet.',
    motivationTitle: 'Motivation',
    proofTitle: 'Beweis',
    logisticsTitle: 'Rahmen',
    payTitle: 'Gehalt',
    mannerTitle: 'Wie du rüberkommst',
    leaveTitle: 'Weglassen',
    proofLead: 'Eine Geschichte, etwa eine Minute. Wenn er eine zweite will, den nächsten Punkt.',
    proofNote:
      'Wenn er fragt, was du gerade machst: Ich habe die ganze Zeit Kundenarbeit über mein eigenes Studio gemacht. Das ist die aktuelle Arbeit. Sag Martin Drexler Design. GHOSTSignal nicht erwähnen. Nicht mit der Dauer der Arbeitslosmeldung anfangen. Eine Zahl nur, wenn er fragt, und erst nach dem Satz zum Studio. Nicht über Geld sprechen. Nicht sagen, dass du dich umschaust.',
    logisticsNote: 'Kein Datum und keinen Status erfinden.',
    payNote: 'Nicht mit 62.000 € anfangen. Keine Rede.',
    motivation: [
      {
        cue: 'Warum: diese Verantwortung in einer Firma, in diesem Feld.',
        say: 'Ich war der einzige Designer für meine eigenen Kunden. Diese Verantwortung will ich in einer Firma, an einem Produkt — damit Kunden es verstehen, Bewerber es wollen und Investoren es glauben.',
      },
      {
        cue: 'Alleiniger Designer. Decks, Datenblätter und ein System, das andere nutzen können.',
        say: 'Ich will der einzige Designer sein, der die Decks, die Datenblätter und ein System baut, das der Rest des Teams nutzen kann, ohne auf mich zu warten.',
      },
      {
        cue: 'Der öffentliche Auftritt liegt hinter der Technik. In einer wachsenden Firma sieht man diese Arbeit.',
        say: 'Von außen liegt der öffentliche Auftritt hinter der Technik. In einer Firma, die wächst, ist es sichtbare Arbeit, diese Lücke zu schließen.',
      },
      {
        cue: 'Zum Schluss: das neue Space Race. Space Force habe ich schon gemacht.',
        say: 'Das ist das neue Space Race, und ich will mit im Raum sein.',
      },
    ],
    proof: [
      'CEPRES. Investoren mussten ein Private-Markets-Produkt verstehen. Ich habe die Produktkommunikation gestaltet und die Art, wie die Firma es erklärt hat. Sechs Private Equity Wire Awards. Auftrag, keine Anstellung.',
      'Space Force. Design Lead, 2021–2024, Recruiting und Marke für die U.S. Space Force und die U.S. Air Force.',
      'Warum jetzt: Ich war der einzige Designer für meine eigenen Kunden. Diese Verantwortung will ich in einer Firma, an einem Produkt.',
    ],
    logistics: [
      'Hybrid in Taufkirchen passt.',
      'Start nach einer kurzen Übergabe. Frag, auf welches Datum sie einstellen. Wenn er ein Datum will: die früheste echte Woche. Wochen, nicht Monate.',
      'Wenn er fragt, ob du in Deutschland arbeiten darfst: der rechtliche Fakt, ein Satz.',
      'Wenn er fragt, warum du hier bist: Meine Familie ist hier. Deshalb bin ich gekommen, und deshalb bleibe ich. Dann zurück zur Stelle.',
    ],
    pay: [
      'Nur wenn er fragt: 75.000 € brutto.',
      'Spanne im Kopf: 70–80.',
      'Wenn das Formular kommt: Das war die Angabe im Formular. 75.000 € ist die Zahl.',
    ],
    manner: [
      'Auf die fette Zeile schauen. Den kleinen Satz nicht vorlesen.',
      'Kurz, konkret, ruhig. Antworten, dann stoppen.',
      'Den offenen Teil ihm überlassen. Wenn er ihn übergibt: Die Seite ist das Argument. Frag, wo das Vertriebs- und Investorenmaterial nicht reicht.',
      'Deine Fragen: alleiniger Designer oder ein kleines Team? Was ändert die US-Produktion für diese Stelle? Wer kommt als Nächstes, und wann höre ich von Ihnen?',
    ],
    leave: [
      'Der Tod deines Vaters, außer er fragt, warum du gekommen bist. Ein Satz, dann die Arbeit.',
      'Ein Plan, in die USA zurückzugehen, andere Optionen, andere Angebote, oder dass du keine Eile hast.',
      'Deine Partnerin. Die Familie ist der Satz zum Bleiben.',
    ],
  },
} as const

type Lang = keyof typeof copy

export function InterviewSheet({ lang }: { lang: Lang }) {
  const text = copy[lang]

  return (
    <main className={styles.sheet}>
      <header className={styles.top}>
        <p>{text.kicker}</p>
        <div className={styles.switch} role="group" aria-label="Language">
          <a href="/blackwave/interview" aria-current={lang === 'en' ? 'page' : undefined}>
            EN
          </a>
          <a href="/blackwave/interview?lang=de" aria-current={lang === 'de' ? 'page' : undefined}>
            DE
          </a>
        </div>
        <h1>{text.title}</h1>
      </header>
      <div className={styles.grid}>
        <section>
          <h2><span>01</span> {text.motivationTitle}</h2>
          <ul>
            {text.motivation.map((item) => (
              <li key={item.cue}>
                {item.cue}
                <span className={styles.say}>{item.say}</span>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2><span>02</span> {text.proofTitle}</h2>
          <p className={styles.lead}>{text.proofLead}</p>
          <ul>
            {text.proof.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className={styles.note}>{text.proofNote}</p>
        </section>
        <section>
          <h2><span>03</span> {text.logisticsTitle}</h2>
          <ul>
            {text.logistics.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className={styles.note}>{text.logisticsNote}</p>
        </section>
        <section>
          <h2><span>04</span> {text.payTitle}</h2>
          <ul>
            {text.pay.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className={styles.note}>{text.payNote}</p>
        </section>
        <section>
          <h2><span>05</span> {text.mannerTitle}</h2>
          <ul>
            {text.manner.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>
      </div>
      <footer className={styles.hold}>
        <h2>{text.leaveTitle}</h2>
        <ul>
          {text.leave.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </footer>
    </main>
  )
}
