"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { event, navigation } from "@/lib/event";

const initialRoute = typeof window === "undefined" ? "" : window.location.pathname;
let heroIntroPlayed = false;

function Arrow() {
  return <svg aria-hidden="true" className="arrow arrow-diagonal" viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M8 7h9v9" /></svg>;
}

export default function EventHeader({ registrationOpen }: { registrationOpen: boolean }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isSocialChallenge = pathname === "/social-media-challenge";
  const sectionHref = (id: string) => `${isHome ? "" : "/"}#${id}`;
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const logoPath = "/logos/agentx-bharat-transparent.png";

  useLayoutEffect(() => {
    if (!isHome || initialRoute !== "/" || heroIntroPlayed) return;
    heroIntroPlayed = true;
    const navigationEntry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const isReload = navigationEntry?.type === "reload";
    if (
      (isReload || ((!location.hash || location.hash === "#home") && window.scrollY < 16)) &&
      navigationEntry?.type !== "back_forward" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const site = document.querySelector(".site-field-notes");
      if (!site) return;
      site.classList.add("hero-intro-active");
      window.setTimeout(() => site.classList.remove("hero-intro-active"), 1050);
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

  return (
    <header className="site-header">
      <a className="brand-mark" href={sectionHref("home")} aria-label="AgentX Bharat home"><Image className="brand-logo" src={logoPath} alt="AgentX Bharat Buildathon" width={400} height={351} priority /></a>
      <button ref={menuRef} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>
        <span>{menuOpen ? "Close" : "Menu"}</span><svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d={menuOpen ? "m6 6 12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
      </button>
      <nav ref={navRef} id="site-nav" className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
        {navigation.map(([label, id]) => {
          const current = isHome && activeSection === id;
          return <a key={id} className={current ? "active" : ""} href={sectionHref(id)} onClick={() => setMenuOpen(false)} aria-current={current ? "location" : undefined}>{label}</a>;
        })}
        <a className={`social-challenge-nav${isSocialChallenge ? " active" : ""}`} href="/social-media-challenge" onClick={() => setMenuOpen(false)} aria-current={isSocialChallenge ? "page" : undefined}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><rect x="4" y="3.5" width="16" height="17" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M7.5 17c.8-2 2.2-3 4.5-3s3.7 1 4.5 3M8 6h.01"/></svg>
          <span>Social Media Challenge</span>
        </a>
        <a className="nav-cta" href={registrationOpen ? event.registrationUrl : sectionHref("registration")} onClick={() => setMenuOpen(false)}>{registrationOpen ? "Register" : "Registration soon"}<Arrow /></a>
      </nav>
    </header>
  );
}
