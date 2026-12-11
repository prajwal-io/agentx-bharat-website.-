"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import { event } from "@/lib/event";

type FaqItem = {
  id: string;
  question: string;
  answer: ReactNode;
  searchText: string;
};

function highlightQuestion(question: string, query: string) {
  const start = question.toLocaleLowerCase().indexOf(query.toLocaleLowerCase());
  if (!query || start < 0) return question;

  const end = start + query.length;
  return (
    <>
      {question.slice(0, start)}
      <mark className="faq-match">{question.slice(start, end)}</mark>
      {question.slice(end)}
    </>
  );
}

export default function TextRevealFaqs({ registrationOpen }: { registrationOpen: boolean }) {
  const listId = useId();
  const searchId = useId();
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const normalizedQuery = query.trim().toLocaleLowerCase();

  const faqItems = useMemo<FaqItem[]>(() => {
    const trackNames = event.tracks.map((track) => track.title);
    const registrationAnswer = registrationOpen
      ? "Sign up through the official registration form."
      : "Registration details have not been announced yet. Ask to be notified on WhatsApp.";

    return [
      {
        id: "date",
        question: "When and where is AgentX Bharat?",
        answer: `${event.date} in ${event.city}. The venue and schedule will be announced when confirmed.`,
        searchText: `${event.date} ${event.city} venue schedule`,
      },
      {
        id: "audience",
        question: "Who is this buildathon for?",
        answer: "Students, developers, AI engineers, founders, and aspiring builders interested in practical AI agents.",
        searchText: "students developers AI engineers founders builders practical AI agents",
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
        searchText: `public tracks ${trackNames.join(" ")}`,
      },
      {
        id: "registration",
        question: "How do I register?",
        answer: registrationOpen
          ? <>Sign up through the <a className="text-link" href={event.registrationUrl}>official registration form</a>.</>
          : <>Registration details have not been announced yet. <a className="text-link" href={event.registrationUpdatesUrl} target="_blank" rel="noopener noreferrer">Ask to be notified on WhatsApp</a>.</>,
        searchText: registrationAnswer,
      },
      {
        id: "workshop",
        question: "Are workshop details available?",
        answer: "A pre-event workshop is planned. Topic, timing, and registration details are forthcoming.",
        searchText: "pre-event workshop topic timing registration details",
      },
      {
        id: "fees",
        question: "Are there attendance fees?",
        answer: "Fees have not been announced. We’ll update this page when details are confirmed.",
        searchText: "fees cost attendance price",
      },
      {
        id: "teams",
        question: "Can I join solo or with a team?",
        answer: "Team format and size have not been announced. Confirmed details will appear here.",
        searchText: "team format size join solo",
      },
      {
        id: "travel",
        question: "What about travel and accommodation?",
        answer: "Travel and accommodation information has not been announced. Check back here for confirmed guidance.",
        searchText: "travel accommodation hotel stay",
      },
      {
        id: "bring",
        question: "What should I bring?",
        answer: "Attendee and equipment requirements have not been announced. We’ll post them here before the event.",
        searchText: "attendee equipment laptop requirements bring",
      },
    ];
  }, [registrationOpen]);

  const visibleItems = useMemo(() => {
    if (!normalizedQuery) return faqItems;
    return faqItems.filter((item) =>
      `${item.question} ${item.searchText}`.toLocaleLowerCase().includes(normalizedQuery)
    );
  }, [faqItems, normalizedQuery]);

  function toggleItem(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <section className="faq section-wrap" id="faq" aria-labelledby={`${listId}-title`}>
      <div className="section-kicker"><span>Frequently asked questions</span></div>
      <div className="faq-grid">
        <h2 id={`${listId}-title`}>Good to<br /><em>know.</em></h2>
        <div className="faq-list">
          <div className="faq-search">
            <label className="faq-search-label" htmlFor={searchId}>Find an answer</label>
            <div className="faq-search-control">
              <span className="faq-search-icon" aria-hidden="true" />
              <input
                id={searchId}
                type="search"
                value={query}
                onChange={(inputEvent) => setQuery(inputEvent.target.value)}
                placeholder="Search questions"
                autoComplete="off"
              />
              {query && (
                <button className="faq-search-clear" type="button" onClick={() => setQuery("")}>
                  Clear
                </button>
              )}
            </div>
            {normalizedQuery && (
              <p className="faq-search-status" role="status" aria-live="polite">
                {visibleItems.length === 0
                  ? "No questions match your search."
                  : `${visibleItems.length} ${visibleItems.length === 1 ? "answer" : "answers"} found`}
              </p>
            )}
          </div>

          <div className="faq-items">
            {visibleItems.map((item) => {
              const isOpen = openId === item.id;
              const triggerId = `${listId}-${item.id}-trigger`;
              const panelId = `${listId}-${item.id}-panel`;

              return (
                <div className="faq-row" data-open={isOpen} key={item.id}>
                  <button
                    aria-controls={panelId}
                    aria-expanded={isOpen}
                    className="faq-trigger"
                    id={triggerId}
                    onClick={() => toggleItem(item.id)}
                    type="button"
                  >
                    <span>{highlightQuestion(item.question, normalizedQuery)}</span>
                    <span className="faq-indicator" aria-hidden="true" />
                  </button>
                  <div
                    aria-hidden={!isOpen}
                    aria-labelledby={triggerId}
                    className="faq-panel"
                    id={panelId}
                    inert={!isOpen}
                    role="region"
                  >
                    <div className="faq-panel-inner">
                      <p className="faq-answer">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
