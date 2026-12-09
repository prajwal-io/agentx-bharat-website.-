import Image from "next/image";
import Link from "next/link";
import { AgentXBharatMark } from "@/components/AgentXBharatMark";
import EventHeader from "@/components/EventHeader";
import InteractiveDemo from "@/components/InteractiveDemo";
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
    <div className={`site site-${variation}`}>
      <ScrollRevealObserver />
      <a className="skip-link" href="#main">Skip to content</a>
      <EventHeader registrationOpen={registrationOpen} />

      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            {variation === "foundry" && <AgentXBharatMark className="hero-emblem" size={82} />}
            <p className="hero-kicker">AGENTX BHARAT · AI BUILDATHON</p>
            <h1>Build for the<br />real world<span className="hero-period">.</span></h1>
            <p className="hero-lede">AI agents for real Indian businesses.</p>
            <p className="hero-audience">For students, developers, AI engineers, founders, and aspiring builders.</p>
            <div className="event-facts"><span><CalendarIcon />{event.date}</span><span><PinIcon />{event.city}</span></div>
            <a className="button button-blue hero-register" href={registrationOpen ? event.registrationUrl : "#registration"}>{registrationOpen ? "Register for AgentX" : "Registration opening soon"}{registrationOpen && <Arrow diagonal />}</a>
          </div>
          <div className="hero-visual"><Image className="hero-art" src="/hero-hyderabad.png" alt="A shopkeeper and customers use a phone at a Hyderabad kirana shop, with Charminar in the distance." width={1536} height={1024} priority sizes="(max-width: 767px) calc(100vw - 32px), 58vw" /><div className="hero-notification"><span>Example reply</span><strong>“I’ve kept 1 kg of rice aside for you.”</strong></div></div>
          <div className="hero-trackband" id="tracks-preview"><span className="track-label">Tracks</span>{event.tracks.map((track, index) => <a className="hero-track" key={track.number} href="#tracks"><Image className={index === 0 ? "hero-track-icon hero-track-icon-voice" : "hero-track-icon hero-track-icon-workflow"} src={index === 0 ? "/icons/voice-agent-ink.png" : "/icons/agentic-workflow-simple.png"} alt="" width={72} height={72} /><span>{track.title}</span></a>)}</div>
          <div className="hero-host"><span>Presented by</span><Image src="/logos/backtobase-transparent.png" alt="BacktoBase" width={400} height={100} priority /></div>
        </section>

        <section className="organizers-section section-wrap" id="organizers" aria-label="Organizers" data-reveal>
          <div className="org-grid">
            <article className="org-col org-col-b2b">
              <div className="org-logo-stage"><Image className="org-logo-b2b" src="/logos/backtobase-transparent.png" alt="BacktoBase" width={400} height={100} /></div>
              <p className="org-desc">Back to Base brings students, professionals, mentors, and creators together through practical learning, meaningful connections, and real-world experiences—bridging the gap between campus and industry.</p>
            </article>
            <div className="org-presented" aria-label="Presented by"><span className="org-presented-wing" aria-hidden="true" /><span className="org-presented-title">PRESENTED BY</span><span className="org-presented-wing" aria-hidden="true" /></div>
            <article className="org-col org-col-cv">
              <div className="org-logo-stage"><Image className="org-logo-cv" src="/logos/code-viveks-clean.png" alt="Code Viveks, SVIT Coding Club" width={360} height={360} /></div>
              <p className="org-desc">Code Viveks is SVIT&apos;s student-led coding community, fostering technical learning, collaboration, and innovation through workshops, hackathons, coding sessions, and hands-on projects.</p>
            </article>
          </div>
        </section>

        <section className="manifesto section-wrap" id="about" data-reveal>
          <div className="section-kicker"><span>01 — THE OPPORTUNITY</span><span>Less spectacle. More useful.</span></div>
          <div className="manifesto-grid"><h2>Good technology<br />starts by <em>listening.</em></h2><div className="manifesto-copy"><p>Small businesses spend time answering the same questions and coordinating the same tasks. A well-built agent can take on a useful part of that work, while people stay in control.</p><p>AgentX Bharat brings builders together to make those ideas concrete: understand the need, build a working response, and make the next step clear.</p><div className="manifesto-actions"><Link href="/about-agentx" className="button button-blue manifesto-discover">Discover AgentX Bharat <Arrow /></Link><a href="#demo" className="text-link">See a small example <Arrow /></a></div></div></div>
          <figure className="manifesto-visual" data-reveal><div className="manifesto-visual-frame"><Image className="manifesto-art" src="/about/homepage_opportunity_bharat_1796746447243.jpg" alt="Young Indian builders collaborating around an AI agent, with scenes of local businesses, agriculture, and education." width={1408} height={768} sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1100px) calc(100vw - 48px), min(1440px, calc(100vw - 80px))" /><span className="hero-corner hero-corner-tl" aria-hidden="true" /><span className="hero-corner hero-corner-br" aria-hidden="true" /></div><figcaption className="manifesto-visual-caption"><span>AI INNOVATION FOR BHARAT</span><strong>Built by people to solve real problems across local businesses, agriculture, education, and everyday life.</strong></figcaption></figure>
        </section>

        <section className="demo-section section-wrap" id="demo">
          <div className="section-kicker"><span>02 — A SMALL SIMULATION</span><span>Not a live service</span></div>
          <InteractiveDemo />
        </section>

        <section className="tracks section-wrap" id="tracks">
          <div className="section-kicker"><span>03 — CHOOSE A PROBLEM</span><span>Two public tracks</span></div>
          <div className="tracks-heading"><h2>Make it <em>matter.</em></h2><p>Build a working prototype around a real business need, then show what it can do.</p></div>
          <div className="track-list">{event.tracks.map((track) => <article className="track-row" key={track.number}><span className="track-number">{track.number}</span><div className="track-main"><h3>{track.title}</h3><p>{track.description}</p><span className="track-example">{track.example}</span></div><a className="track-arrow" href="#registration" aria-label={`Registration information for ${track.title}`}><Arrow diagonal /></a></article>)}</div>
        </section>

        <section className="expect section-wrap">
          <div className="section-kicker"><span>04 — WHAT TO EXPECT</span><span>Make something useful</span></div><div className="expect-grid"><h2>Bring a question.<br /><em>Leave with a build.</em></h2><div><p>Come ready to explore how agentic systems can help real businesses. Pick a track, work through a problem, and shape an idea into something you can show.</p><div className="expect-notes"><span>01 <b>Find the friction</b></span><span>02 <b>Build the response</b></span><span>03 <b>Show what it can do</b></span></div></div></div>
        </section>

        <section className="workshop section-wrap" id="workshop"><div className="workshop-stamp">BEFORE<br />THE BUILD</div><div className="workshop-content"><div className="section-kicker"><span>05 — PRE-EVENT WORKSHOP</span><span>Details to come</span></div><h2>Start with the<br /><em>right questions.</em></h2><p>A pre-event workshop is planned. Topic, timing, and sign-up details will be posted here once confirmed.</p><span className="pending-label">WORKSHOP DETAILS · TO BE ANNOUNCED</span></div></section>

        <section className="schedule section-wrap" id="schedule"><div className="section-kicker"><span>06 — THE DAY</span><span>A date to build around</span></div><div className="schedule-grid"><h2>One day.<br /><em>Many possibilities.</em></h2><div className="schedule-card"><span>MARK YOUR CALENDAR</span><strong>{event.dateParts.day} <i>{event.dateParts.month.slice(0, 3).toUpperCase()}</i></strong><span>{event.dateParts.year} <b>·</b> {event.city.toUpperCase()}</span><div className="schedule-rule" /><p>Venue and session times will be posted here once confirmed.</p><span className="pending-label">RUN OF SHOW · COMING SOON</span></div></div></section>

        <section className="people section-wrap"><div className="section-kicker"><span>07 — SPEAKERS, MENTORS & PARTNERS</span><span>Lineup to be announced</span></div><div className="people-grid"><div><h2>Good people.<br /><em>Good work.</em></h2><p>AgentX Bharat Buildathon is presented by BacktoBase. Speaker, mentor, and partner details will be shared once confirmed.</p><Image className="backtobase-logo" src="/logos/backtobase-transparent.png" alt="BacktoBase" width={300} height={85} /></div><div className="cohost-card"><Image src="/logos/code-viveks-clean.png" alt="Code Viveks, SVIT Coding Club" width={200} height={200} /><strong>{event.coHost}</strong></div></div></section>

        <section className="registration section-wrap" id="registration"><div className="registration-inner"><p className="eyebrow">YOUR NEXT STEP STARTS HERE</p><h2>Have a problem<br />worth <em>solving?</em></h2><p>{registrationOpen ? "Registration is open. Use the official form to sign up for the buildathon." : "Registration isn’t open yet. The official sign-up link will be posted here when it is."}</p>{registrationOpen ? <a className="button button-paper" href={event.registrationUrl}>Register for AgentX<Arrow diagonal /></a> : <button className="button button-paper" type="button" disabled>Registration opening soon</button>}<span className="registration-note">{event.date} <b>·</b> {event.city}</span><div className="registration-mark" aria-hidden="true">AX</div></div></section>

        <TextRevealFaqs registrationOpen={registrationOpen} />
      </main>

      <footer id="footer" className="site-footer section-wrap">
        <FooterInkScene />
      </footer>
    </div>
  );
}
