import { event } from "@/lib/event";

function TextReveal({ text }: { text: string }) {
  let characterIndex = 0;

  return <><span className="sr-only">{text}</span><span aria-hidden="true">{text.split(/(\s+)/u).map((segment, segmentIndex) => {
    const startIndex = characterIndex;
    characterIndex += segment.length;

    if (/^\s+$/u.test(segment)) return segment;

    return <span key={segmentIndex} style={{ whiteSpace: "nowrap" }}>{Array.from(segment).map((character, index) => <span className="faq-answer-char" key={index} style={{ animationDelay: `${(startIndex + index) * 8}ms` }}>{character}</span>)}</span>;
  })}</span></>;
}

export default function TextRevealFaqs({ registrationOpen }: { registrationOpen: boolean }) {
  const faqItems = [
    {
      id: "date",
      question: "When and where is AgentX Bharat?",
      answer: `${event.date} in ${event.city}. The venue and schedule will be announced when confirmed.`,
    },
    {
      id: "audience",
      question: "Who is this buildathon for?",
      answer: "Students, developers, AI engineers, founders, and aspiring builders interested in practical AI agents.",
    },
    {
      id: "tracks",
      question: "What can I build?",
      answer: "Choose from the public tracks: AI Voice Agents for Small Businesses or Agentic Workflows.",
    },
    {
      id: "registration",
      question: "How do I register?",
      answer: registrationOpen ? <><TextReveal text="Sign up through the " /><a className="text-link" href={event.registrationUrl}><TextReveal text="official registration form" /></a><TextReveal text="." /></> : "Registration details have not been announced yet. Check back here for the official link.",
    },
    {
      id: "workshop",
      question: "Are workshop details available?",
      answer: "A pre-event workshop is planned. Topic, timing, and registration details are forthcoming.",
    },
    {
      id: "fees",
      question: "Are there attendance fees?",
      answer: "Fees have not been announced. We’ll update this page when details are confirmed.",
    },
    {
      id: "teams",
      question: "Can I join solo or with a team?",
      answer: "Team format and size have not been announced. Confirmed details will appear here.",
    },
    {
      id: "travel",
      question: "What about travel and accommodation?",
      answer: "Travel and accommodation information has not been announced. Check back here for confirmed guidance.",
    },
    {
      id: "bring",
      question: "What should I bring?",
      answer: "Attendee and equipment requirements have not been announced. We’ll post them here before the event.",
    },
  ];

  return (
    <section className="faq section-wrap" id="faq">
      <div className="section-kicker"><span>QUESTIONS, ANSWERED</span><span>More details as they’re confirmed</span></div>
      <div className="faq-grid">
        <h2>Good to<br /><em>know.</em></h2>
        <div className="faq-list">
          {faqItems.map(({ id, question, answer }) => (
            <details key={id} name="event-faq">
              <summary>{question}<span className="faq-indicator" aria-hidden="true" /></summary>
              <p className="faq-answer">{typeof answer === "string" ? <TextReveal text={answer} /> : answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
