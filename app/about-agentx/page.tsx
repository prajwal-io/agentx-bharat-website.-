import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FooterInkScene from "@/components/FooterInkScene";
import EventHeader from "@/components/EventHeader";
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
      <svg className="arch-motif" viewBox="0 0 36 18" fill="none">
        <path d="M2 16h7v-4c0-5 4-9 9-10 5 1 9 5 9 10v4h7" />
        <circle cx="18" cy="11" r="1.4" />
      </svg>
      <span className="arch-line" />
    </div>
  );
}

const opportunityThemes = [
  {
    number: "01",
    title: "LOCAL BUSINESSES",
    description: "Helping businesses improve everyday operations through intelligent AI solutions.",
    image: "/about/about_opportunity_business_1796745749036.jpg",
    alt: "Editorial illustration of an Indian local shopkeeper and merchant reviewing voice-assisted store summaries on a tablet.",
  },
  {
    number: "02",
    title: "EDUCATION",
    description: "Exploring ways AI agents can make learning and educational support more accessible.",
    image: "/about/about_opportunity_education_1796745748824.jpg",
    alt: "Editorial illustration of two young Indian students collaborating on interactive study diagrams in a sunlit library.",
  },
  {
    number: "03",
    title: "AGRICULTURE",
    description: "Building solutions that address practical challenges faced by agricultural communities.",
    image: "/about/about_opportunity_agriculture_1796745750940.jpg",
    alt: "Editorial illustration of an Indian farmer and young innovator reviewing field guidance on a tablet.",
  },
  {
    number: "04",
    title: "EVERYDAY SERVICES",
    description: "Simplifying everyday tasks and services through intelligent assistance.",
    image: "/about/about_opportunity_services_1796745751920.jpg",
    alt: "Editorial illustration of a neighborhood clinic coordinator and citizen scheduling an appointment with voice assistance.",
  },
] as const;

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
    description: "Present your work and compete for prizes.",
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

function ProfileIcon({ id }: { id: (typeof participantProfiles)[number]["id"] }) {
  switch (id) {
    case "dev":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
          <rect x="4" y="6" width="24" height="16" rx="2" />
          <path d="M11 12l-3 2.5L11 17M21 12l3 2.5L21 17M17.5 11l-3 7M10 26h12" />
        </svg>
      );
    case "ai":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
          <circle cx="16" cy="16" r="4" />
          <circle cx="7" cy="9" r="2.2" />
          <circle cx="25" cy="9" r="2.2" />
          <circle cx="7" cy="23" r="2.2" />
          <circle cx="25" cy="23" r="2.2" />
          <path d="M9 10.6l4 3.2M23 10.6l-4 3.2M9 21.4l4-3.2M23 21.4l-4-3.2" />
        </svg>
      );
    case "design":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
          <path d="M6 22l12-12 4 4-12 12H6v-4Z" />
          <path d="M15.5 12.5l4 4M20.5 7.5a2.8 2.8 0 0 1 4 4l-2.5 2.5-4-4 2.5-2.5Z" />
          <circle cx="9.5" cy="9.5" r="2" />
        </svg>
      );
    case "entrepreneurs":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
          <path d="M16 5v4M8.5 8.5l2.5 2.5M23.5 8.5L21 11" />
          <path d="M11.5 19.5a6 6 0 1 1 9 0c-.8.9-1.5 2-1.5 3.5h-6c0-1.5-.7-2.6-1.5-3.5Z" />
          <path d="M13 26h6" />
        </svg>
      );
    case "beginners":
      return (
        <svg aria-hidden="true" viewBox="0 0 32 32" fill="none">
          <path d="M6 8.5c4 0 7.5 1.2 10 3.5 2.5-2.3 6-3.5 10-3.5v15c-4 0-7.5 1.2-10 3.5-2.5-2.3-6-3.5-10-3.5v-15Z" />
          <path d="M16 12v15" />
        </svg>
      );
  }
}

function ExpectIcon({ number }: { number: string }) {
  switch (number) {
    case "01":
      return (
        <svg aria-hidden="true" viewBox="0 0 28 28" fill="none">
          <rect x="4" y="5" width="20" height="14" rx="1.5" />
          <path d="M9 23h10M14 19v4M9 11l3 2.5L9 16M15 15h4" />
        </svg>
      );
    case "02":
      return (
        <svg aria-hidden="true" viewBox="0 0 28 28" fill="none">
          <circle cx="10" cy="10" r="3.2" />
          <circle cx="19" cy="11.5" r="2.6" />
          <path d="M4.5 22a5.5 5.5 0 0 1 11 0M15.5 22a4.5 4.5 0 0 1 8 0" />
        </svg>
      );
    case "03":
      return (
        <svg aria-hidden="true" viewBox="0 0 28 28" fill="none">
          <path d="M14 4v5M14 19v5M4 14h5M19 14h5" />
          <circle cx="14" cy="14" r="4.5" />
          <circle cx="14" cy="14" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );
    case "04":
      return (
        <svg aria-hidden="true" viewBox="0 0 28 28" fill="none">
          <path d="M5 19l6-6 4 4 8-8" />
          <path d="M18 9h5v5" />
        </svg>
      );
    case "05":
      return (
        <svg aria-hidden="true" viewBox="0 0 28 28" fill="none">
          <circle cx="14" cy="7" r="2.5" />
          <circle cx="7" cy="20" r="2.5" />
          <circle cx="21" cy="20" r="2.5" />
          <path d="M12.5 9.2L8.4 17.8M15.5 9.2l4.1 8.6M9.5 20h9" />
        </svg>
      );
    default:
      return (
        <svg aria-hidden="true" viewBox="0 0 28 28" fill="none">
          <path d="M8 6h12v6a6 6 0 0 1-12 0V6Z" />
          <path d="M8 8H5a2 2 0 0 0 0 4h3M20 8h3a2 2 0 0 1 0 4h-3M14 18v5M10 23h8" />
        </svg>
      );
  }
}

function CollaborationEmblemSvg() {
  return (
    <svg
      className="about-cta-artwork"
      viewBox="0 0 420 300"
      fill="none"
      role="img"
      aria-label="Illustration of builders and a friendly AI assistant collaborating beneath an Indian architectural arch"
    >
      {/* Subtle architectural arch & grid */}
      <path d="M36 272V146c0-58 46-96 174-126 128 30 174 68 174 126v126" stroke="rgba(201,154,70,0.45)" strokeWidth="1.4" />
      <path d="M62 272V152c0-45 36-76 148-102 112 26 148 57 148 102v120" stroke="rgba(245,242,233,0.18)" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="24" y1="272" x2="396" y2="272" stroke="rgba(201,154,70,0.55)" strokeWidth="1.2" />

      {/* Connected AI nodes above */}
      <path d="M124 94c34-26 84-30 120-12 28 14 54 10 74-6" stroke="rgba(201,154,70,0.72)" strokeWidth="1.2" />
      <circle cx="124" cy="94" r="3.5" fill="#c99a46" />
      <circle cx="186" cy="76" r="4.5" fill="#f5f2e9" stroke="#c99a46" strokeWidth="1.5" />
      <circle cx="244" cy="82" r="3.5" fill="#c99a46" />
      <circle cx="318" cy="76" r="3" fill="#f5f2e9" stroke="#c99a46" strokeWidth="1.4" />

      {/* Left Builder Figure */}
      <circle cx="132" cy="148" r="18" fill="#f5f2e9" stroke="#c99a46" strokeWidth="1.6" />
      <path d="M120 144c3-8 21-8 24 0" stroke="#102e5e" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M100 228c0-25 14-42 32-42s32 17 32 42v44H100v-44Z" fill="#e9e4d5" stroke="#c99a46" strokeWidth="1.5" />
      <path d="M148 206l32-12" stroke="#102e5e" strokeWidth="3" strokeLinecap="round" />

      {/* Central Shared Prototype Screen */}
      <rect x="172" y="170" width="76" height="54" rx="5" fill="#102e5e" stroke="#c99a46" strokeWidth="1.6" />
      <path d="M186 196h14l8-10 8 16 6-6h12" stroke="#c99a46" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="186" cy="182" r="2.2" fill="#f5f2e9" />
      <circle cx="234" cy="182" r="2.2" fill="#f5f2e9" />
      <path d="M196 224l-4 14h36l-4-14" stroke="#c99a46" strokeWidth="1.4" />

      {/* Friendly AI Robot Figure (Right) */}
      <rect x="266" y="132" width="46" height="36" rx="14" fill="#f5f2e9" stroke="#c99a46" strokeWidth="1.6" />
      <rect x="274" y="141" width="30" height="18" rx="7" fill="#102e5e" />
      <circle cx="283" cy="149" r="2.2" fill="#c99a46" />
      <circle cx="295" cy="149" r="2.2" fill="#c99a46" />
      <path d="M285 154c2.5 2 5.5 2 8 0" stroke="#f5f2e9" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="289" y1="132" x2="289" y2="121" stroke="#c99a46" strokeWidth="1.5" />
      <circle cx="289" cy="119" r="3" fill="#c99a46" />
      <path d="M262 216c0-22 12-38 27-38s27 16 27 38v56h-54v-56Z" fill="#efeadd" stroke="#c99a46" strokeWidth="1.5" />
      <path d="M265 202l-22-8" stroke="#102e5e" strokeWidth="3" strokeLinecap="round" />
      <circle cx="289" cy="212" r="8" fill="#102e5e" stroke="#c99a46" strokeWidth="1.4" />
    </svg>
  );
}

export default function AboutAgentXPage() {
  const registrationOpen = event.registrationUrl.length > 0;

  return (
    <div className="site site-field-notes about-page" id="about-top">
      <ScrollRevealObserver />
      <a className="skip-link" href="#main">Skip to content</a>
      <EventHeader registrationOpen={registrationOpen} />

      <main id="main" className="about-page-main">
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
                width={1280}
                height={960}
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

          <div className="opportunity-grid">
            {opportunityThemes.map((item, idx) => (
              <article className="opportunity-card" key={item.number} style={{ transitionDelay: `${idx * 70}ms` }}>
                <div className="opportunity-media">
                  <Image
                    className="opportunity-img"
                    src={item.image}
                    alt={item.alt}
                    width={960}
                    height={720}
                    sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1100px) 46vw, 23vw"
                  />
                </div>
                <div className="opportunity-body">
                  <span className="opportunity-index tabular-nums">{item.number} · PROBLEM SPACE</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>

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
                  src="/about/about_purpose_bridge_1796745751758.jpg"
                  alt="Illustration of an Indian developer collaborating with a friendly AI robot, connecting a community problem sketch to a structured digital solution."
                  width={1280}
                  height={960}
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
                  <ProfileIcon id={profile.id} />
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
                    <ExpectIcon number={item.number} />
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

              <div className="takeaways-schematic" aria-hidden="true">
                <svg viewBox="0 0 340 120" fill="none">
                  <path d="M12 104h316" stroke="rgba(23,23,23,0.16)" strokeWidth="1" />
                  <path d="M34 62c44-34 94-34 136 0 42 34 92 34 136 0" stroke="rgba(201,154,70,0.75)" strokeWidth="1.4" />
                  <circle cx="34" cy="62" r="5" fill="#173a70" />
                  <circle cx="102" cy="44" r="5" fill="#c99a46" />
                  <circle cx="170" cy="62" r="6" fill="#173a70" stroke="#c99a46" strokeWidth="2" />
                  <circle cx="238" cy="80" r="5" fill="#c99a46" />
                  <circle cx="306" cy="62" r="5" fill="#173a70" />
                </svg>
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
                  <Link className="button button-gold-outline" href="/#registration">
                    Registration opening soon <Arrow />
                  </Link>
                )}
              </div>
              <span className="registration-note">{event.date} <b>·</b> {event.city}</span>
            </div>

            <div className="about-cta-visual">
              <CollaborationEmblemSvg />
            </div>
          </div>
        </section>
      </main>

      <footer id="footer" className="site-footer section-wrap"><FooterInkScene /></footer>
    </div>
  );
}
