import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FooterInkScene from "@/components/FooterInkScene";
import { ExperienceInkArt } from "@/components/ExperienceInkArt";
import EventHeader from "@/components/EventHeader";
import ParticipantInkArt from "@/components/ParticipantInkArt";
import "./about.css";
import Opportunities from "@/components/Opportunities";
import ScrollRevealObserver from "@/components/ScrollRevealObserver";
import { event } from "@/lib/event";

export const metadata: Metadata = {
  title: "About AgentX Bharat | AgentX Bharat Buildathon",
  description:
    "An initiative by Back to Base, bringing curious minds, aspiring developers, and innovators together to build AI agents that address real challenges across India.",
};

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" className={`arrow${diagonal ? " arrow-diagonal" : ""}`} viewBox="0 0 24 24" fill="none">
      <path d={diagonal ? "M7 17 17 7M8 7h9v9" : "M4 12h16m-7-7 7 7-7 7"} />
    </svg>
  );
}

function BackArrow() {
  return (
    <svg aria-hidden="true" className="arrow arrow-back" viewBox="0 0 24 24" fill="none">
      <path d="M20 12H4m7-7-7 7 7 7" />
    </svg>
  );
}

function ArchDivider() {
  return (
    <div className="arch-divider" aria-hidden="true">
      <span className="arch-line" />
      <svg className="arch-motif" viewBox="0 0 48 20" fill="none">
        <path d="M3 16h42M7 16c5-7 10-11 17-11s12 4 17 11" />
        <path d="M12 16v-3m24 3v-3" />
        <circle cx="7" cy="16" r="1.2" fill="currentColor" />
        <circle cx="24" cy="5" r="1.5" fill="var(--paper)" />
        <circle cx="41" cy="16" r="1.2" fill="currentColor" />
      </svg>
      <span className="arch-line" />
    </div>
  );
}

const experienceStages = [
  {
    number: "01",
    label: "EXPLORE",
    description: "Discover AI agents, emerging technologies, and real-world opportunities.",
  },
  {
    number: "02",
    label: "BUILD",
    description: "Collaborate, experiment, and develop practical AI-powered solutions.",
  },
  {
    number: "03",
    label: "SHOWCASE",
    description: "Present working prototypes and demonstrate the impact of your ideas.",
  },
] as const;

const participantProfiles = [
  {
    id: "dev",
    title: "Students and aspiring developers",
    description: "Bring curiosity and energy to turn classroom ideas into working prototypes alongside peers.",
  },
  {
    id: "ai",
    title: "AI and machine learning enthusiasts",
    description: "Explore multi-step reasoning, voice interfaces, and agentic tool orchestration in practice.",
  },
  {
    id: "design",
    title: "Designers and creative problem solvers",
    description: "Shape thoughtful, human-first interactions that make complex technology feel natural.",
  },
  {
    id: "entrepreneurs",
    title: "Aspiring entrepreneurs and innovators",
    description: "Examine real community friction points and test practical solutions grounded in local context.",
  },
  {
    id: "beginners",
    title: "Beginners curious about building with AI",
    description: "Start from curiosity—collaborate across disciplines and learn step by step as you build.",
  },
] as const;

const buildathonExpectations = [
  {
    number: "01",
    title: "HANDS-ON LEARNING",
    description: "Learn through a preparatory workshop.",
  },
  {
    number: "02",
    title: "EXPERT MENTORSHIP",
    description: "Receive guidance from experienced professionals.",
  },
  {
    number: "03",
    title: "AI TOOLS & TECHNOLOGIES",
    description: "Explore emerging AI tools and technologies.",
  },
  {
    number: "04",
    title: "REAL-WORLD PROBLEM SOLVING",
    description: "Work on practical challenges.",
  },
  {
    number: "05",
    title: "COMMUNITY & NETWORKING",
    description: "Connect with developers, innovators, and communities.",
  },
  {
    number: "06",
    title: "SHOWCASE & COMPETE",
    description: "Present your prototype and explain the problem it solves.",
  },
] as const;

const takeaways = [
  {
    number: "01",
    title: "A working AI prototype",
    note: "Move from initial question to a demonstrable agent or workflow.",
  },
  {
    number: "02",
    title: "Practical technical knowledge",
    note: "Gain applied experience with modern AI agent tools and architecture.",
  },
  {
    number: "03",
    title: "Valuable feedback",
    note: "Hear perspectives from mentors, peers, and practitioners on your approach.",
  },
  {
    number: "04",
    title: "Meaningful connections",
    note: "Meet builders, designers, and communities who care about grounded impact.",
  },
  {
    number: "05",
    title: "A portfolio-worthy project",
    note: "Walk away with work you can present, refine, and continue building beyond the event.",
  },
] as const;

export default function AboutAgentXPage() {
  const registrationOpen = event.registrationUrl.length > 0;

  return (
    <div className="site site-field-notes about-page" id="about-top">
      <ScrollRevealObserver />
      <a className="skip-link" href="#main">Skip to content</a>
      <EventHeader registrationOpen={registrationOpen} />

      <main id="main" className="about-page-main" tabIndex={-1}>
        {/* HERO SECTION */}
        <section className="about-hero section-wrap">
          <div className="about-hero-copy">
            <Link className="about-back-link" href="/">
              <BackArrow /> Back to Event Overview
            </Link>
            <p className="hero-kicker">AGENTX BHARAT · ABOUT THE BUILDATHON</p>
            <h1>
              Built for Bharat.<br />
              Powered by <em>AI.</em><br />
              Driven by Builders<span className="hero-period">.</span>
            </h1>
            <p className="about-hero-supporting">
              An initiative by Back to Base, bringing curious minds, aspiring developers, and innovators together to build AI agents that address real challenges across India.
            </p>
            <div className="hero-rule" aria-hidden="true" />
            <div className="about-hero-actions">
              <a className="button button-blue hero-register" href="#opportunity">
                Explore the Vision <Arrow />
              </a>
              <Link className="text-link about-inline-link" href="/#tracks">
                View Official Tracks <Arrow diagonal />
              </Link>
            </div>
            <div className="about-hero-meta">
              <span>{event.date}</span>
              <span aria-hidden="true">·</span>
              <span>{event.city}</span>
              <span aria-hidden="true">·</span>
              <span>Initiative by Back to Base</span>
            </div>
          </div>

          <div className="about-hero-visual">
            <div className="about-hero-frame">
              <Image
                className="about-hero-art"
                src="/about/about_hero_collaboration_1796745747829.jpg"
                alt="Diverse Indian students and developers collaborating around a laptop with a friendly AI assistant robot, framed by Indian architectural arches."
                width={1200}
                height={896}
                priority
                sizes="(max-width: 900px) calc(100vw - 32px), 50vw"
              />
              <span className="hero-corner hero-corner-tl" aria-hidden="true" />
              <span className="hero-corner hero-corner-br" aria-hidden="true" />
            </div>
            <div className="about-hero-caption">
              <span>HUMAN + AGENT COLLABORATION</span>
              <strong>Building technology rooted in Indian context</strong>
            </div>
          </div>
        </section>

        {/* SECTION 01 — THE OPPORTUNITY */}
        <section className="about-opportunity section-wrap" id="opportunity" data-reveal>
          <div className="section-kicker">
            <span>01 — THE OPPORTUNITY</span>
            <span>Real problems worth solving</span>
          </div>

          <div className="about-section-lead">
            <h2>
              India is full of problems<br /><em>worth solving.</em>
            </h2>
            <p className="about-lead-copy">
              From local businesses and education to agriculture and everyday services, India presents a unique set of opportunities where artificial intelligence can make a meaningful difference. AgentX Bharat aims to turn these opportunities into practical solutions.
            </p>
          </div>

          <Opportunities />

          <p className="about-clarifier">
            These four areas illustrate real-world Indian opportunities for exploration and are distinct from the official event tracks on the main page.
          </p>
        </section>

        {/* SECTION 02 — OUR PURPOSE */}
        <section className="about-purpose section-wrap" id="purpose" data-reveal>
          <div className="section-kicker">
            <span>02 — OUR PURPOSE</span>
            <span>Learning meets real-world application</span>
          </div>

          <div className="purpose-split">
            <div className="purpose-copy">
              <h2>
                Technology should solve<br />problems that <em>matter.</em>
              </h2>
              <p>
                We believe that the next generation of AI innovation should not be limited to global problems. It should also address the needs of our local communities, businesses and people.
              </p>
              <p>
                Our intention is to bridge the gap between learning artificial intelligence and applying it to real-world problems, while encouraging participants to build technology that is{" "}
                <strong className="purpose-highlight">Accessible</strong>,{" "}
                <strong className="purpose-highlight">Relevant</strong> and{" "}
                <strong className="purpose-highlight">Impactful</strong> for Bharat.
              </p>

              <div className="purpose-pillars" aria-label="Core principles">
                <div className="purpose-pillar">
                  <span className="tabular-nums">01</span>
                  <strong>Accessible</strong>
                </div>
                <div className="purpose-pillar">
                  <span className="tabular-nums">02</span>
                  <strong>Relevant</strong>
                </div>
                <div className="purpose-pillar">
                  <span className="tabular-nums">03</span>
                  <strong>Impactful</strong>
                </div>
              </div>
            </div>

            <div className="purpose-visual">
              <div className="purpose-frame">
                <Image
                  className="purpose-img"
                  src="/about/purpose-collaboration-ink.webp"
                  alt="A neighborhood shopkeeper and a young builder sketch a practical solution together at the shop counter."
                  width={1448}
                  height={1086}
                  sizes="(max-width: 900px) calc(100vw - 32px), 46vw"
                />
                <span className="hero-corner hero-corner-tl" aria-hidden="true" />
                <span className="hero-corner hero-corner-br" aria-hidden="true" />
              </div>
              <p className="purpose-caption">
                From everyday observations to practical AI-powered workflows.
              </p>
            </div>
          </div>

          <ArchDivider />
        </section>

        {/* SECTION 03 — WHAT IS AGENTX BHARAT? */}
        <section className="about-experience section-wrap" id="experience" data-reveal>
          <div className="section-kicker">
            <span>03 — THE EXPERIENCE</span>
            <span>Hands-on buildathon journey</span>
          </div>

          <div className="about-section-lead">
            <h2>
              From ideas to<br /><em>intelligent solutions.</em>
            </h2>
            <div className="experience-intro">
              <p>
                A hands-on buildathon where participants explore AI agents, work on practical problem statements, collaborate with fellow builders and transform their ideas into working prototypes.
              </p>
              <p>
                The focus is on intelligent, practical solutions that understand the needs of Indian users, businesses and communities.
              </p>
            </div>
          </div>

          <div className="stages-progression" aria-label="Buildathon progression">
            {experienceStages.map((stage, index) => (
              <div className="stage-step-wrap" key={stage.number}>
                <article className="stage-card">
                  <div className="stage-head">
                    <span className="stage-num tabular-nums">{stage.number}</span>
                    <span className="stage-divider-dot" aria-hidden="true" />
                    <h3>{stage.label}</h3>
                  </div>
                  <p>{stage.description}</p>
                </article>
                {index < experienceStages.length - 1 && (
                  <div className="stage-connector" aria-hidden="true">
                    <svg className="stage-connector-svg" viewBox="0 0 64 20" fill="none">
                      <line className="stage-connector-line" x1="0" y1="10" x2="54" y2="10" />
                      <path className="stage-connector-head" d="M48 4l6 6-6 6" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="about-clarifier">
            Illustrative flow of how participants build during the event; official schedule details are published on the main event page.
          </p>
        </section>

        {/* SECTION 04 — WHO SHOULD APPLY? */}
        <section className="about-who section-wrap" id="who-can-join" data-reveal>
          <div className="section-kicker">
            <span>04 — WHO CAN JOIN?</span>
            <span>All disciplines welcome</span>
          </div>

          <div className="about-section-lead">
            <h2>
              Different minds. One mission.<br /><em>Build for Bharat.</em>
            </h2>
            <p className="about-lead-copy">
              Whether you are exploring AI for the first time or have already built projects, AgentX Bharat offers a space to learn, experiment and create.
            </p>
          </div>

          <div className="profiles-grid">
            {participantProfiles.map((profile, idx) => (
              <article className="profile-card" key={profile.id} style={{ transitionDelay: `${idx * 60}ms` }}>
                <div className="profile-icon-wrap">
                  <ParticipantInkArt id={profile.id} />
                </div>
                <span className="profile-index tabular-nums">0{idx + 1}</span>
                <h3>{profile.title}</h3>
                <p>{profile.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 05 — WHAT CAN YOU EXPECT? */}
        <section className="about-expect section-wrap" id="what-to-expect" data-reveal>
          <div className="section-kicker">
            <span>05 — THE BUILDATHON EXPERIENCE</span>
            <span>Crafted for growth</span>
          </div>

          <div className="about-section-lead">
            <h2>
              More than just building.<br /><em>An opportunity to grow.</em>
            </h2>
          </div>

          <div className="expect-highlights-grid">
            {buildathonExpectations.map((item, idx) => (
              <article className="expect-highlight-card" key={item.number} style={{ transitionDelay: `${idx * 55}ms` }}>
                <div className="expect-highlight-top">
                  <span className="expect-highlight-num tabular-nums">{item.number}</span>
                  <div className="expect-highlight-icon">
                    <ExperienceInkArt number={item.number} />
                  </div>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 06 — WHAT WILL YOU TAKE HOME? */}
        <section className="about-takeaways section-wrap" id="takeaways" data-reveal>
          <div className="section-kicker">
            <span>06 — BEYOND THE BUILDATHON</span>
            <span>Opportunities from the experience</span>
          </div>

          <div className="takeaways-layout">
            <div className="takeaways-intro">
              <h2>
                Leave with more<br />than just <em>a memory.</em>
              </h2>
              <p>
                Beyond the competition, participants will have the opportunity to leave with a working AI prototype, practical technical knowledge, valuable feedback, new connections and a project they can showcase in their portfolio or develop further.
              </p>

              <div className="takeaways-schematic">
                <Image
                  src="/about/takeaways-prototype-ink.webp"
                  alt="A young builder shares a working prototype with collaborators around a table covered in project notes."
                  width={1448}
                  height={1086}
                  sizes="(max-width: 900px) 100vw, 38vw"
                />
                <span>Five opportunities you can carry forward</span>
              </div>
            </div>

            <ol className="takeaways-list">
              {takeaways.map((item) => (
                <li className="takeaway-row" key={item.number}>
                  <span className="takeaway-num tabular-nums">{item.number}</span>
                  <div className="takeaway-content">
                    <h3>{item.title}</h3>
                    <p>{item.note}</p>
                  </div>
                  <span className="takeaway-mark" aria-hidden="true">→</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FINAL CALL-TO-ACTION SECTION */}
        <section className="about-cta section-wrap" data-reveal>
          <div className="about-cta-inner">
            <div className="about-cta-copy">
              <p className="eyebrow">AGENTX BHARAT · JOIN THE MOVEMENT</p>
              <h2>
                Come with curiosity.<br />
                Build with purpose.<br />
                Leave with something <em>meaningful.</em>
              </h2>
              <p className="about-cta-supporting">
                Be part of a community of builders exploring how AI can create meaningful solutions for Bharat.
              </p>
              <div className="about-cta-actions">
                <Link className="button button-paper about-cta-primary" href="/#tracks">
                  Explore the Buildathon <Arrow />
                </Link>
                {registrationOpen ? (
                  <a className="button button-gold-outline" href={event.registrationUrl}>
                    Register for AgentX <Arrow diagonal />
                  </a>
                ) : (
                  <a className="button button-gold-outline" href={event.registrationUpdatesUrl} target="_blank" rel="noopener noreferrer">
                    Get registration updates <Arrow diagonal />
                  </a>
                )}
              </div>
              <span className="registration-note">{event.date} <b>·</b> {event.city}</span>
            </div>

            <div className="about-cta-visual">
              <Image
                className="about-cta-artwork"
                src="/about/cta-builders-ink.webp"
                alt="A woman engineer, student builder, and neighborhood shopkeeper gather around a laptop to celebrate a shared solution."
                width={1448}
                height={1086}
                sizes="(max-width: 900px) 80vw, 34vw"
              />
            </div>
          </div>
        </section>
      </main>

      <footer id="footer" className="site-footer section-wrap"><FooterInkScene /></footer>
    </div>
  );
}
