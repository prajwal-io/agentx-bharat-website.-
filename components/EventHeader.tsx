"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { event, navigation } from "@/lib/event";

const introDuration = 2100;

function Arrow() {
  return <svg aria-hidden="true" className="arrow arrow-diagonal" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

export default function EventHeader({ registrationOpen }: { registrationOpen: boolean }) {
  const isHome = usePathname() === "/";
  const sectionHref = (id: string) => `${isHome ? "" : "/"}#${id}`;
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [animateIntro, setAnimateIntro] = useState(false);
  const logoRef = useRef<HTMLImageElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const introSkipRef = useRef<HTMLButtonElement>(null);
  const restoreIntroFocus = useRef(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const gradientId = "agentx-intro-ink";
  const logoPath = "/logos/agentx-bharat-transparent.png";

  function finishIntro() {
    restoreIntroFocus.current = introRef.current?.contains(document.activeElement) ?? false;
    setAnimateIntro(false);
  }

  useLayoutEffect(() => {
    if (!isHome) return;
    const navigationEntry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    if (
      (!location.hash || location.hash === "#home") &&
      window.scrollY < 16 &&
      navigationEntry?.type !== "back_forward" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setAnimateIntro(true);
    }
  }, [isHome]);

  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
    }, { rootMargin: "-24% 0px -64% 0px" });
    navigation.forEach(([, id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuRef.current?.focus();
    }
    function closeOnOutsidePress(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (!menuRef.current?.contains(event.target) && !navRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsidePress);
    };
  }, [menuOpen]);

  useLayoutEffect(() => {
    if (!animateIntro) return;
    const logo = logoRef.current;
    const intro = introRef.current;
    const site = logo?.closest(".site");
    if (!logo || !intro || !site) return;

    const rect = logo.getBoundingClientRect();
    const frame = intro.getBoundingClientRect();
    if (!rect.width || !rect.height || !frame.width || !frame.height) {
      finishIntro();
      return;
    }

    const centeredWidth = Math.min(frame.width * .65, 272);
    intro.style.setProperty("--intro-duration", `${introDuration}ms`);
    intro.style.setProperty("--intro-width", `${centeredWidth}px`);
    intro.style.setProperty("--intro-ratio", `${rect.width} / ${rect.height}`);
    intro.style.setProperty("--intro-x", `${rect.left + rect.width / 2 - (frame.left + frame.width / 2)}px`);
    intro.style.setProperty("--intro-y", `${rect.top + rect.height / 2 - (frame.top + frame.height / 2)}px`);
    intro.style.setProperty("--intro-scale", String(rect.width / centeredWidth));
    site.classList.add("intro-playing", "intro-has-played");
    site.setAttribute("inert", "");
    introSkipRef.current?.focus({ preventScroll: true });

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") finishIntro();
    };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const failSafe = window.setTimeout(finishIntro, introDuration + 250);
    window.addEventListener("keydown", onEscape);
    window.addEventListener("resize", finishIntro);
    window.addEventListener("scroll", finishIntro, { passive: true });
    window.addEventListener("hashchange", finishIntro);
    motion.addEventListener("change", finishIntro);

    return () => {
      site.classList.remove("intro-playing");
      site.removeAttribute("inert");
      window.clearTimeout(failSafe);
      if (restoreIntroFocus.current) {
        restoreIntroFocus.current = false;
        logo.closest("a")?.focus({ preventScroll: true });
      }
      window.removeEventListener("keydown", onEscape);
      window.removeEventListener("resize", finishIntro);
      window.removeEventListener("scroll", finishIntro);
      window.removeEventListener("hashchange", finishIntro);
      motion.removeEventListener("change", finishIntro);
    };
  }, [animateIntro]);

  return (
    <header className="site-header">
      <a className="brand-mark" href={sectionHref("home")} aria-label="AgentX Bharat home"><Image ref={logoRef} className="brand-logo" src={logoPath} alt="AgentX Bharat Buildathon" width={400} height={351} priority /></a>
      <button ref={menuRef} className="menu-toggle" type="button" disabled={animateIntro} aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>
        <span>{menuOpen ? "Close" : "Menu"}</span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d={menuOpen ? "m6 6 12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
      </button>
      {animateIntro && createPortal(
        <div className="ink-intro" ref={introRef}>
          <div className="ink-intro-paper" aria-hidden="true" />
          <div className="ink-intro-shutters" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="ink-intro-mark" aria-hidden="true" onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) finishIntro();
          }}>
            <svg className="ink-intro-streams" viewBox="0 0 350 160" fill="none">
              <defs><linearGradient id={gradientId}><stop stopColor="#173a70" /><stop offset=".52" stopColor="#4c7a94" /><stop offset="1" stopColor="#c38d3b" /></linearGradient></defs>
              <g stroke={`url(#${gradientId})`} strokeLinecap="round">
                <path pathLength="1" d="M42 121C74 160 146 72 203 98S252 135 312 52" />
                <path pathLength="1" d="M214 83C248 52 251 133 309 124" />
              </g>
            </svg>
            <Image className="ink-intro-art" src={logoPath} alt="" width={400} height={351} />
            <Image className="ink-intro-name" src={logoPath} alt="" width={400} height={351} />
          </div>
          <button ref={introSkipRef} className="intro-skip" type="button" onClick={finishIntro}>Skip intro</button>
        </div>,
        document.body
      )}
      <nav ref={navRef} id="site-nav" className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation" inert={animateIntro} aria-hidden={animateIntro}>
        {navigation.map(([label, id]) => {
          const current = isHome && activeSection === id;
          return <a key={id} className={current ? "active" : ""} href={sectionHref(id)} onClick={() => setMenuOpen(false)} aria-current={current ? "location" : undefined}>{label}</a>;
        })}
        <a className="nav-cta" href={registrationOpen ? event.registrationUrl : sectionHref("registration")} onClick={() => setMenuOpen(false)}>{registrationOpen ? "Register" : "Registration soon"}<Arrow /></a>
      </nav>
    </header>
  );
}
