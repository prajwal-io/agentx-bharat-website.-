"use client";

import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import { event } from "@/lib/event";

export default function EventFooter({ isHome = false }: { isHome?: boolean }) {
  function handleBackToTop(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }

  return (
    <footer className="site-footer section-wrap">
      <div className="footer-top">
        <div className="footer-brand">
          {isHome ? (
            <a className="brand-mark" href="#home" aria-label="Back to top" onClick={handleBackToTop}>
              <Image className="brand-logo" src="/logos/agentx-bharat-transparent.png" alt="AgentX Bharat Buildathon" width={220} height={193} />
            </a>
          ) : (
            <Link className="brand-mark" href="/" aria-label="Return to AgentX Bharat home">
              <Image className="brand-logo" src="/logos/agentx-bharat-transparent.png" alt="AgentX Bharat Buildathon" width={220} height={193} />
            </Link>
          )}
        </div>

        <div className="footer-partners" aria-label="Event hosts">
          <div className="footer-partner-block footer-partner-presenter">
            <span>PRESENTED BY</span>
            <Image src="/logos/backtobase-transparent.png" alt="Presented by BacktoBase" width={220} height={74} />
          </div>
          <span className="footer-partner-divider" aria-hidden="true" />
          <div className="footer-partner-block footer-partner-cohost">
            <span>COMMUNITY PARTNER</span>
            <Image src="/logos/code-viveks-clean.png" alt="Co-hosted by Code Viveks, SVIT Coding Club" width={180} height={180} />
          </div>
        </div>

        <span className="footer-tagline">
          BUILD WITH INTENT.<br />BUILD FOR HERE.
        </span>

        <a
          href={isHome ? "#home" : "#about-top"}
          className="back-top"
          onClick={handleBackToTop}
        >
          Back to top <span className="back-top-arrow" aria-hidden="true">↑</span>
        </a>
      </div>

      <div className="footer-bottom">
        <span className="footer-copy">© {event.date.slice(-4)} AGENTX BHARAT BUILDATHON</span>
        <span className="footer-credits">PRESENTED BY BACKTOBASE · CO-HOSTED BY {event.coHost.toUpperCase()}</span>
        <span className="footer-location">{event.city.toUpperCase()}</span>
      </div>
    </footer>
  );
}
