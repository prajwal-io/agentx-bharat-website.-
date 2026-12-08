import Image from "next/image";
import Link from "next/link";
import { AgentXBharatMark } from "@/components/AgentXBharatMark";
import EventFooter from "@/components/EventFooter";
import EventHeader from "@/components/EventHeader";
import InteractiveDemo from "@/components/InteractiveDemo";
import ScrollRevealObserver from "@/components/ScrollRevealObserver";
import TracksExplorer from "@/components/TracksExplorer";
import { event } from "@/lib/event";

type HomeProps = { variation: "field-notes" | "foundry" };

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" className={`arrow${diagonal ? " arrow-diagonal" : ""}`} viewBox="0 0 24 24" fill="none">
      <path d={diagonal ? "M7 17 17 7M8 7h9v9" : "M4 12h16m-7-7 7 7-7 7"} />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <rect x="3.5" y="5" width="17" height="16" rx="1.5" />
      <path d="M7.5 3v4M16.5 3v4M4 9.5h16" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function ArchDivider() {
  return (
    <div className="arch-divider" aria-hidden="true">
      <span className="arch-line" />
      <svg className="arch-motif" viewBox="0 0 36 18" fill="none">
        <path d="M2 16h7v-4c0-5 4-9 9-10 5 1 9 5 9 10v4h7" />
        <circle cx="18" cy="11" r="1.4" />
      </svg>
      <span className="arch-line" />
    </div>
  );
}

export default function Home({ variation }: HomeProps) {
  const registrationOpen = event.registrationUrl.length > 0;

  return (
    <div className={`site site-${variation}`}>
      <ScrollRevealObserver />
      <a className="skip-link" href="#main">Skip to content</a>
      <EventHeader registrationOpen={registrationOpen} />

      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            {variation === "foundry" && <AgentXBharatMark className="hero-emblem" size={82} />}
            <p className="hero-kicker">AGENTX BHARAT · AI BUILDATHON</p>
            <h1>
              Build for the<br />
              <span className="hero-accent-word">real world</span>
              <span className="hero-period">.</span>
            </h1>
            <p className="hero-lede">AI agents for real Indian businesses.</p>
            <p className="hero-audience">For students, developers, AI engineers, founders, and aspiring builders.</p>
            <div className="hero-rule" aria-hidden="true" />
            <div className="event-facts">
              <span><CalendarIcon />{event.date}</span>
              <span><PinIcon />{event.city}</span>
            </div>
            <a className="button button-blue hero-register" href={registrationOpen ? event.registrationUrl : "#registration"}>
              {registrationOpen ? "Register for AgentX" : "Registration opening soon"}
              {registrationOpen ? <Arrow diagonal /> : <Arrow />}
            </a>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-frame">
              <Image
                className="hero-art"
                src="/hero-hyderabad.png"
                alt="A shopkeeper and customers use a phone at a Hyderabad kirana shop, with Charminar in the distance."
                width={1536}
                height={1024}
                priority
                sizes="(max-width: 767px) calc(100vw - 32px), 58vw"
              />
              <span className="hero-corner hero-corner-tl" aria-hidden="true" />
              <span className="hero-corner hero-corner-br" aria-hidden="true" />
            </div>
            <div className="hero-notification">
              <span>Agent BharatX</span>
              <strong>“I get down his life, rest now.”</strong>
            </div>
          </div>

          <div className="hero-trackband" id="tracks-preview">
            <span className="track-label">Tracks</span>
            {event.tracks.map((track, index) => (
              <a className="hero-track" key={track.number} href="#tracks">
                <Image
                  className={index === 0 ? "hero-track-icon hero-track-icon-voice" : "hero-track-icon hero-track-icon-workflow"}
                  src={index === 0 ? "/icons/voice-agent-ink.png" : "/icons/agentic-workflow-simple.png"}
                  alt=""
                  width={72}
                  height={72}
                />
                <span>{track.title}</span>
              </a>
            ))}
          </div>
        </section>

        <section className="organizers-section section-wrap" id="organizers" aria-label="Organizers" data-reveal>
          <div className="org-grid">
            <article className="org-col org-col-b2b">
              <div className="org-logo-stage">
                <Image
                  className="org-logo-b2b"
                  src="/logos/backtobase-transparent.png"
                  alt="BacktoBase"
                  width={400}
                  height={100}
                  priority
                />
              </div>
              <p className="org-desc">
                Back to Base brings students, professionals, mentors, and creators together through practical learning, meaningful connections, and real-world experiences—bridging the gap between campus and industry.
              </p>
            </article>

            <div className="org-presented" aria-label="Presented by">
              <span className="org-presented-wing" aria-hidden="true" />
              <span className="org-presented-title">PRESENTED BY</span>
              <span className="org-presented-wing" aria-hidden="true" />
            </div>

            <article className="org-col org-col-cv">
              <div className="org-logo-stage">
                <Image
                  className="org-logo-cv"
                  src="/logos/code-viveks-clean.png"
                  alt="Code Viveks, SVIT Coding Club"
                  width={360}
                  height={360}
                  priority
                />
              </div>
              <p className="org-desc">
                Code Viveks is SVIT&apos;s student-led coding community, fostering technical learning, collaboration, and innovation through workshops, hackathons, coding sessions, and hands-on projects.
              </p>
            </article>
          </div>
        </section>

        <section className="manifesto section-wrap" id="about" data-reveal>
          <div className="section-kicker">
            <span>01 — THE OPPORTUNITY</span>
            <span>Less spectacle. More useful.</span>
          </div>
          <div className="manifesto-grid">
            <h2>
              Good technology<br />starts by <em>listening.</em>
            </h2>
            <div className="manifesto-copy">
              <p>
                Small businesses spend time answering the same questions and coordinating the same tasks. A well-built agent can take on a useful part of that work, while people stay in control.
              </p>
              <p>
                AgentX Bharat brings builders together to make those ideas concrete: understand the need, build a working response, and make the next step clear.
              </p>
              <div className="manifesto-actions">
                <Link href="/about-agentx" className="button button-blue manifesto-discover">
                  Discover AgentX Bharat <Arrow />
                </Link>
                <a href="#demo" className="text-link">
                  See a small example <Arrow />
                </a>
              </div>
            </div>
          </div>

          <figure className="manifesto-visual" data-reveal>
            <div className="manifesto-visual-frame">
              <Image
                className="manifesto-art"
                src="/about/homepage_opportunity_bharat_1796746447243.jpg"
                alt="Editorial illustration of young Indian builders collaborating around an AI agent laptop with a friendly AI assistant, framed by Indian archways depicting local businesses, agriculture, and education."
                width={1408}
                height={768}
                sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1100px) calc(100vw - 48px), min(1440px, calc(100vw - 80px))"
              />
              <span className="hero-corner hero-corner-tl" aria-hidden="true" />
              <span className="hero-corner hero-corner-br" aria-hidden="true" />
            </div>
            <figcaption className="manifesto-visual-caption">
              <span>AI INNOVATION FOR BHARAT</span>
              <strong>Built by people to solve real problems across local businesses, agriculture, education, and everyday life.</strong>
            </figcaption>
          </figure>

          <ArchDivider />
        </section>

        <section className="demo-section section-wrap" id="demo" data-reveal>
          <div className="section-kicker">
            <span>02 — A SMALL SIMULATION</span>
            <span>Not a live service</span>
          </div>
          <InteractiveDemo />
        </section>

        <section className="tracks section-wrap" id="tracks" data-reveal>
          <div className="section-kicker">
            <span>03 — CHOOSE A PROBLEM</span>
            <span>Two public tracks</span>
          </div>
          <div className="tracks-heading">
            <h2>Make it <em>matter.</em></h2>
            <p>Start with a real need. Build a thoughtful agent or workflow around it.</p>
          </div>
          <TracksExplorer
            tracks={event.tracks}
            registrationOpen={registrationOpen}
            registrationUrl={event.registrationUrl}
          />
        </section>

        <section className="expect section-wrap" data-reveal>
          <div className="section-kicker">
            <span>04 — WHAT TO EXPECT</span>
            <span>Make something useful</span>
          </div>
          <div className="expect-grid">
            <h2>
              Bring a question.<br /><em>Leave with a build.</em>
            </h2>
            <div>
              <p>
                Come ready to explore how agentic systems can help real businesses. Pick a track, work through a problem, and shape an idea into something you can show.
              </p>
              <div className="expect-notes">
                <span><em className="tabular-nums">01</em> <b>Find the friction</b></span>
                <span><em className="tabular-nums">02</em> <b>Build the response</b></span>
                <span><em className="tabular-nums">03</em> <b>Show what it can do</b></span>
              </div>
            </div>
          </div>
        </section>

        <section className="workshop section-wrap" id="workshop" data-reveal>
          <div className="workshop-stamp">BEFORE<br />THE BUILD</div>
          <div className="workshop-content">
            <div className="section-kicker">
              <span>05 — PRE-EVENT WORKSHOP</span>
              <span>Details to come</span>
            </div>
            <h2>
              Start with the<br /><em>right questions.</em>
            </h2>
            <p>
              A pre-event workshop is planned. Topic, timing, and sign-up details will be shared once confirmed.
            </p>
            <div className="workshop-meta-grid">
              <div className="workshop-meta-item">
                <span>TRACKS COVERED</span>
                <strong>Voice Agents &amp; Agentic Workflows</strong>
              </div>
              <div className="workshop-meta-item">
                <span>PARTICIPATION</span>
                <strong>Technical &amp; Non-Technical Builders</strong>
              </div>
            </div>
            <span className="pending-label">WORKSHOP DETAILS · TO BE ANNOUNCED</span>
          </div>
        </section>

        <section className="schedule section-wrap" id="schedule" data-reveal>
          <div className="section-kicker">
            <span>06 — THE DAY</span>
            <span>A date to build around</span>
          </div>
          <div className="schedule-grid">
            <div className="schedule-lead">
              <h2>
                One day.<br /><em>Many possibilities.</em>
              </h2>
              <ol className="schedule-timeline" aria-label="Event milestones">
                <li>
                  <span className="timeline-node" aria-hidden="true" />
                  <div>
                    <span className="timeline-kicker">STAGE 01 · PRE-EVENT</span>
                    <strong>Pre-event Workshop</strong>
                    <p>Topic, timing, and sign-up details to be announced.</p>
                  </div>
                </li>
                <li className="is-featured">
                  <span className="timeline-node" aria-hidden="true" />
                  <div>
                    <span className="timeline-kicker">STAGE 02 · BUILDATHON DAY</span>
                    <strong>{event.date}</strong>
                    <p>{event.city} · In-person build &amp; demos.</p>
                  </div>
                </li>
                <li>
                  <span className="timeline-node" aria-hidden="true" />
                  <div>
                    <span className="timeline-kicker">STAGE 03 · RUN OF SHOW</span>
                    <strong>Session Times &amp; Venue</strong>
                    <p>Forthcoming once confirmed.</p>
                  </div>
                </li>
              </ol>
            </div>
            <div className="schedule-card">
              <span>MARK YOUR CALENDAR</span>
              <strong className="tabular-nums">20 <i>FEB</i></strong>
              <span>2027 <b>·</b> HYDERABAD, INDIA</span>
              <div className="schedule-rule" />
              <p>Session times are forthcoming. Venue: {event.venue}.</p>
              <span className="pending-label">RUN OF SHOW · COMING SOON</span>
            </div>
          </div>
        </section>

        <section className="people section-wrap" data-reveal>
          <div className="section-kicker">
            <span>07 — SPEAKERS, MENTORS &amp; PARTNERS</span>
            <span>Lineup to be announced</span>
          </div>
          <div className="people-intro">
            <h2>
              Good people. <em>Good work.</em>
            </h2>
            <p>
              Speaker, mentor, and partner details will be shared once confirmed.
            </p>
          </div>
        </section>

        <section className="registration section-wrap" id="registration" data-reveal>
          <div className="registration-inner">
            <p className="eyebrow">YOUR NEXT STEP STARTS HERE</p>
            <h2>
              Have a problem<br />worth <em>solving?</em>
            </h2>
            <p>Bring your curiosity. We’ll share registration details as soon as they’re ready.</p>
            {registrationOpen ? (
              <a className="button button-paper" href={event.registrationUrl}>
                Register for AgentX<Arrow diagonal />
              </a>
            ) : (
              <button className="button button-paper" type="button" disabled>
                Registration opening soon
              </button>
            )}
            <span className="registration-note">{event.date} <b>·</b> {event.city}</span>
            <div className="registration-mark" aria-hidden="true">AX</div>
          </div>
        </section>

        <section className="faq section-wrap" id="faq" data-reveal>
          <div className="section-kicker">
            <span>QUESTIONS, ANSWERED</span>
            <span>More details as they’re confirmed</span>
          </div>
          <div className="faq-grid">
            <h2>
              Good to<br /><em>know.</em>
            </h2>
            <div className="faq-list">
              <details>
                <summary>When and where is AgentX Bharat? <span>+</span></summary>
                <p>{event.date} in {event.city}. The venue and schedule will be announced when confirmed.</p>
              </details>
              <details>
                <summary>Who is this buildathon for? <span>+</span></summary>
                <p>Students, developers, AI engineers, founders, and aspiring builders interested in practical AI agents.</p>
              </details>
              <details>
                <summary>What can I build? <span>+</span></summary>
                <p>Choose from the public tracks: AI Voice Agents for Small Businesses or Agentic Workflows.</p>
              </details>
              <details>
                <summary>How do I register? <span>+</span></summary>
                <p>Registration details have not been announced yet. Check back here for the official link.</p>
              </details>
              <details>
                <summary>Are workshop details available? <span>+</span></summary>
                <p>A pre-event workshop is planned. Topic, timing, and registration details are forthcoming.</p>
              </details>
            </div>
          </div>
        </section>
      </main>

      <EventFooter isHome />
    </div>
  );
}
