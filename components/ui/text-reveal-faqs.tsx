import { event } from "@/lib/event";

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
      answer: <>Choose from the public tracks: {event.tracks.map((track, index) => (
        <span key={track.id}>
          {index === 0 ? "" : index === event.tracks.length - 1 ? ", or " : ", "}
          <a href={`#${track.id}`}>{track.title}</a>
        </span>
      ))}.</>,
    },
    {
      id: "registration",
      question: "How do I register?",
      answer: registrationOpen ? <>Sign up through the <a className="text-link" href={event.registrationUrl}>official registration form</a>.</> : <>Registration details have not been announced yet. <a className="text-link" href={event.registrationUpdatesUrl} target="_blank" rel="noopener noreferrer">Ask to be notified on WhatsApp</a>.</>,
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
      <div className="section-kicker"><span>Frequently asked questions</span></div>
      <div className="faq-grid">
        <h2>Good to<br /><em>know.</em></h2>
        <div className="faq-list">
          {faqItems.map(({ id, question, answer }) => (
            <details key={id} name="event-faq">
              <summary>{question}<span className="faq-indicator" aria-hidden="true" /></summary>
              <p className="faq-answer">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
