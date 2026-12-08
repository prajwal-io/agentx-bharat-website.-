"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { event, navigation } from "@/lib/event";

function Arrow() {
  return <svg aria-hidden="true" className="arrow arrow-diagonal" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

export default function EventHeader({ registrationOpen }: { registrationOpen: boolean }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isAboutPage = pathname === "/about-agentx";

  const [activeSection, setActiveSection] = useState(isAboutPage ? "about" : "home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [animateIntro, setAnimateIntro] = useState(false);
  const logoRef = useRef<HTMLImageElement>(null);
  const introAnimation = useRef<Animation | null>(null);

  useEffect(() => {
    setActiveSection(isAboutPage ? "about" : "home");
  }, [isAboutPage]);

  useEffect(() => {
    try {
      if (isHome && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !sessionStorage.getItem("agentx-intro-seen")) {
        sessionStorage.setItem("agentx-intro-seen", "1");
        setAnimateIntro(true);
      }
    } catch {
      // If session storage is unavailable, show the final page without an intro.
    }

    if (!isHome) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
    }, { rootMargin: "-24% 0px -64% 0px" });
    navigation.forEach(([, id]) => {
      if (id === "about") return;
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => {
      observer.disconnect();
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    if (!animateIntro) return;
    const logo = logoRef.current;
    const site = logo?.closest(".site");
    if (!logo || !site) { setAnimateIntro(false); return; }
    site.classList.add("intro-playing");

    const frame = requestAnimationFrame(() => {
      const rect = logo.getBoundingClientRect();
      const dx = window.innerWidth / 2 - rect.left - rect.width / 2;
      const dy = window.innerHeight / 2 - rect.top - rect.height / 2;
      const scale = Math.min(1.55, window.innerWidth * 0.44 / rect.width);
      const animation = logo.animate([
        { transform: "translate(0, 0) scale(.9)", opacity: 0, offset: 0 },
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 1, offset: .32, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, opacity: 1, offset: .53 },
        { transform: "translate(0, 0) scale(1)", opacity: 1, offset: 1, easing: "cubic-bezier(0.77, 0, 0.175, 1)" },
      ], { duration: 2050, fill: "both" });
      introAnimation.current = animation;
      animation.onfinish = () => {
        animation.cancel();
        introAnimation.current = null;
        site.classList.remove("intro-playing");
        setAnimateIntro(false);
      };
    });

    return () => {
      cancelAnimationFrame(frame);
      introAnimation.current?.cancel();
      introAnimation.current = null;
      site.classList.remove("intro-playing");
    };
  }, [animateIntro]);

  function skipIntro() {
    introAnimation.current?.cancel();
    introAnimation.current = null;
    logoRef.current?.closest(".site")?.classList.remove("intro-playing");
    setAnimateIntro(false);
  }

  const navClassName = menuOpen ? "site-nav is-open" : "site-nav";

  return (
    <header className="site-header">
      {isHome ? (
        <a className="brand-mark" href="#home" aria-label="AgentX Bharat home">
          <Image ref={logoRef} className="brand-logo" src="/logos/agentx-bharat-transparent.png" alt="AgentX Bharat Buildathon" width={400} height={351} priority />
        </a>
      ) : (
        <Link className="brand-mark" href="/" aria-label="AgentX Bharat home">
          <Image ref={logoRef} className="brand-logo" src="/logos/agentx-bharat-transparent.png" alt="AgentX Bharat Buildathon" width={400} height={351} priority />
        </Link>
      )}
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span>{menuOpen ? "Close" : "Menu"}</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d={menuOpen ? "m6 6 12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
      </button>
      <button className="intro-skip" type="button" onClick={skipIntro} hidden={!animateIntro}>Skip intro</button>
      <nav id="site-nav" className={navClassName} aria-label="Main navigation" inert={animateIntro} aria-hidden={animateIntro}>
        {navigation.map(([label, id]) => {
          if (id === "about") {
            return (
              <Link
                key={id}
                className={isAboutPage ? "active" : ""}
                href="/about-agentx"
                onClick={() => setMenuOpen(false)}
                aria-current={isAboutPage ? "page" : undefined}
              >
                {label}
              </Link>
            );
          }

          if (isHome) {
            return (
              <a
                key={id}
                className={activeSection === id ? "active" : ""}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={activeSection === id ? "location" : undefined}
              >
                {label}
              </a>
            );
          }

          return (
            <Link
              key={id}
              href={id === "home" ? "/" : `/#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          );
        })}
        {registrationOpen ? (
          <a
            className="nav-cta"
            href={event.registrationUrl}
            onClick={() => setMenuOpen(false)}
          >
            Register
            <Arrow />
          </a>
        ) : (
          <Link
            className="nav-cta"
            href={isHome ? "#registration" : "/#registration"}
            onClick={() => setMenuOpen(false)}
          >
            Registration soon
            <Arrow />
          </Link>
        )}
      </nav>
    </header>
  );
}
