import Image from "next/image";
import Link from "next/link";
import { AgentXBharatMark } from "@/components/AgentXBharatMark";
import EventHeader from "@/components/EventHeader";
import FooterInkScene from "@/components/FooterInkScene";
import ScrollRevealObserver from "@/components/ScrollRevealObserver";
import TextRevealFaqs from "@/components/ui/text-reveal-faqs";
import { event } from "@/lib/event";

type HomeProps = { variation: "field-notes" | "foundry" };

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg aria-hidden="true" className={`arrow${diagonal ? " arrow-diagonal" : ""}`} viewBox="0 0 24 24" fill="none"><path d={diagonal ? "M7 17 17 7M8 7h9v9" : "M4 12h16m-7-7 7 7-7 7"} /></svg>;
}

function CalendarIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="1.5" /><path d="M7.5 3v4M16.5 3v4M4 9.5h16" /></svg>;
}

function PinIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></svg>;
}

export default function Home({ variation }: HomeProps) {
  const registrationOpen = event.registrationUrl.length > 0;

  return (
    <div className={`site site-${variation} home-page`}>
      <ScrollRevealObserver />
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="launch-card" aria-hidden="true">
        <div className="launch-panel launch-panel-top" />
        <div className="launch-panel launch-panel-bottom" />
        <div className="launch-title">
          <Image
            className="launch-logo"
            src="/logos/agentx-bharat-intro.webp"
            alt=""
            width={828}
            height={757}
            priority
            unoptimized
          />
        </div>
      </div>
      <EventHeader registrationOpen={registrationOpen} />

      <main id="main" tabIndex={-1}>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            {variation === "foundry" && <AgentXBharatMark className="hero-emblem" size={82} />}
            <p className="hero-kicker">AGENTX BHARAT · AI BUILDATHON</p>
            <h1>
              <span className="hero-title-line"><span>Build for the</span></span>{" "}
              <span className="hero-title-line"><span>real <span className="ink-word">world<span className="hero-period">.</span>
                  <svg aria-hidden="true" viewBox="0 0 250 19" className="ink-swipe">
                    <path pathLength="1" d="M3 14Q95 -2 246 8Q138 4 42 16" />
                    <path pathLength="1" d="M74 16Q157 7 220 12" />
                  </svg></span></span></span>
            </h1>
            <p className="hero-lede">Build AI agents for real Indian businesses at a one-day buildathon in Hyderabad.</p>
            <div className="event-facts"><span><CalendarIcon />{event.date}</span><span><PinIcon />{event.city}</span></div>
            <div className="hero-next">
              <a className="button button-blue hero-register" href={registrationOpen ? event.registrationUrl : "#tracks"}>
                {registrationOpen ? "Register for the buildathon" : "Explore the tracks"}<Arrow diagonal={registrationOpen} />
              </a>
              {!registrationOpen && (
                <a className="hero-registration-status" href={event.registrationUpdatesUrl} target="_blank" rel="noopener noreferrer">
                  Get registration updates<Arrow diagonal />
                </a>
              )}
            </div>
          </div>
          <div className="hero-visual"><Image className="hero-art" src="/hero-hyderabad.png" alt="A shopkeeper and customers use a phone at a Hyderabad kirana shop, with Charminar in the distance." width={1536} height={1024} priority sizes="(max-width: 767px) calc(100vw - 32px), 58vw" /><div className="hero-notification"><span>Example reply</span><strong>“I’ve kept 1 kg of rice aside for you.”</strong></div></div>
          <div className="hero-trackband" id="tracks-preview"><span className="track-label">Tracks</span>{event.tracks.map((track) => <a className="hero-track" key={track.id} href={`#${track.id}`}><Image className="hero-track-icon" src={track.icon} alt="" width={72} height={72} sizes="(max-width: 767px) 48px, 56px" /><span>{track.title}</span></a>)}</div>
        </section>

        <section className="manifesto section-wrap" id="about">
          <div className="section-kicker"><span>About the buildathon</span></div>
          <div className="event-glimpse">
            <div className="manifesto-copy">
              <h2>Good technology starts by <em>listening.</em></h2>
              <p>AgentX Bharat brings builders together in Hyderabad to turn everyday challenges into practical AI projects. Come with a question, learn alongside other builders, and leave with something you can show.</p>
              <p>Open to students, developers, AI engineers, founders, and aspiring builders.</p>
              <Link className="text-link" href="/about-agentx">Discover AgentX Bharat <Arrow /></Link>
            </div>
            <Image
              className="event-glimpse-art"
              src="/about/homepage_opportunity_bharat_1796746447243.jpg"
              alt="Indian builders collaborating on AI ideas for local shops, education, and agriculture."
              width={1280}
              height={720}
              sizes="(max-width: 767px) calc(100vw - 32px), 50vw"
            />
          </div>
        </section>

        <section className="tracks section-wrap" id="tracks">
          <div className="section-kicker"><span>Tracks</span></div>
          <div className="tracks-heading"><h2>Make it <em>matter.</em></h2><p>Build a working prototype around a real business need, then show what it can do.</p></div>
          <div className="track-list">
            {event.tracks.map((track) => (
              <article className="track-row" id={track.id} key={track.id} tabIndex={-1} data-reveal="track">
                <span className="track-number">{track.number}</span>
                <div className="track-main">
                  <h3>{track.title}</h3>
                  <p>{track.description}</p>
                  {track.directions.length > 0 && (
                    <div className="track-directions-wrap">
                      <p className="track-directions-label">Possible starting points</p>
                      <ul className="track-directions" aria-label="Possible starting points">
                        {track.directions.map((direction) => <li key={direction}>{direction}</li>)}
                      </ul>
                    </div>
                  )}
                  <p className="track-example"><strong>What you could build</strong>{track.example}</p>
                </div>
                <Image className="track-illustration" src={track.icon} alt="" width={144} height={144} sizes="(max-width: 767px) 72px, 128px" />
              </article>
            ))}
          </div>
        </section>

        <section className="sponsor-call section-wrap" id="sponsors" aria-labelledby="sponsor-title">
          <div className="sponsor-call-copy">
            <p className="eyebrow">Partner with AgentX Bharat</p>
            <h2 id="sponsor-title">Call for <em>sponsors.</em></h2>
            <p>Put your brand alongside the builders shaping practical AI for Indian businesses. Tell us how you’d like to support the buildathon.</p>
          </div>
          <a
            className="sponsor-cta"
            href="https://docs.google.com/forms/d/e/1FAIpQLSfya838wS4SqYyeQQ42TpCcglE6BdRliNZsCnn02CMMJoaxWw/viewform?usp=preview"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Become a sponsor</span><Arrow diagonal />
          </a>
        </section>

        <section className="credit-sponsors section-wrap" id="credit-sponsors" aria-labelledby="credit-sponsors-title">
          <div className="credit-sponsors-heading">
            <p className="eyebrow">With thanks to our partners</p>
            <h2 id="credit-sponsors-title">Credit <em>sponsors.</em></h2>
            <p>We’re grateful for the support that helps make AgentX Bharat possible.</p>
          </div>
          <div className="credit-sponsor" aria-label="n8n credit sponsor">
            <Image src="/logos/n8n-logo.png" alt="n8n logo" width={237} height={60} sizes="142px" />
          </div>
        </section>

        <section className="expect section-wrap">
          <div className="section-kicker"><span>What to expect</span></div><div className="expect-grid"><h2>Bring a question.<br /><em>Leave with a build.</em></h2><div><p>Come ready to explore how agentic systems can help real businesses. Pick a track, work through a problem, and shape an idea into something you can show.</p><div className="expect-notes"><span>01 <b>Find the friction</b></span><span>02 <b>Build the response</b></span><span>03 <b>Show what it can do</b></span></div></div></div>
        </section>

        <section className="schedule section-wrap" id="schedule">
          <div className="section-kicker"><span>Event details</span></div>
          <div className="schedule-grid">
            <h2>One day.<br /><em>Many possibilities.</em></h2>
            <div className="schedule-card">
              <p className="event-detail-date">{event.date} · {event.city}</p>
              <dl className="event-detail-list">
                <div><dt>Venue</dt><dd>{event.venue}</dd></div>
                <div><dt>Session times</dt><dd>To be announced</dd></div>
                <div id="workshop"><dt>Pre-event workshop</dt><dd>Topic, timing, and sign-up to be announced</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="people section-wrap" id="organizers" aria-labelledby="organizers-title">
          <div className="section-kicker"><span>Meet the organizers</span><span>Hyderabad · {event.dateParts.year}</span></div>
          <div className="organizer-intro">
            <h2 id="organizers-title">Two communities.<br /><em>One buildathon.</em></h2>
            <p>BacktoBase and Code Viveks bring practical learning and student-led building together to shape AgentX Bharat.</p>
          </div>
          <div className="presenter-partners">
            <article className="presenter-partner presenter-partner-host">
              <div className="presenter-card-top"><span>01</span><span>Presented by</span></div>
              <div className="presenter-mark">
                <Image className="backtobase-logo" src="/logos/backtobase-transparent.png" alt="" width={1600} height={533} sizes="300px" />
              </div>
              <div className="presenter-story">
                <h3 className="presenter-name">{event.host}</h3>
                <p>Connects students and industry professionals through practical learning and hands-on experiences.</p>
              </div>
            </article>
            <span className="presenter-x" aria-hidden="true">X</span>
            <article className="presenter-partner presenter-partner-cohost">
              <div className="presenter-card-top"><span>02</span><span>{event.coHostStatus}</span></div>
              <div className="presenter-mark">
                <Image className="cohost-logo" src="/logos/code-viveks-clean.png" alt="" width={200} height={200} />
              </div>
              <div className="presenter-story">
                <h3 className="presenter-name">{event.coHost}</h3>
                <p>SVIT’s student-led coding community runs workshops, hackathons, and hands-on projects.</p>
              </div>
            </article>
          </div>
        </section>

        <TextRevealFaqs registrationOpen={registrationOpen} />

        <section className="contact-section section-wrap" id="contact-us" aria-labelledby="contact-title">
          <div className="section-kicker"><span>Get in touch</span></div>
          <div className="contact-heading">
            <h2 id="contact-title">Contact <em>us.</em></h2>
            <p>Questions about the event? Reach out to our team.</p>
          </div>
          <div className="contact-cards">
            <article className="contact-card">
              <div>
                <p className="eyebrow">Event coordinator</p>
                <h3>Prajwal</h3>
              </div>
              <a href="tel:+918106347599" aria-label="Call Prajwal at 81063 47599">81063 47599<Arrow diagonal /></a>
            </article>
            <article className="contact-card">
              <div>
                <p className="eyebrow">Event team</p>
                <h3>Sai Deekshith</h3>
              </div>
              <a href="tel:+919063889171" aria-label="Call Sai Deekshith at 90638 89171">90638 89171<Arrow diagonal /></a>
            </article>
          </div>
        </section>
      </main>

      <footer id="footer" className="site-footer section-wrap">
        <FooterInkScene />
      </footer>
    </div>
  );
}
