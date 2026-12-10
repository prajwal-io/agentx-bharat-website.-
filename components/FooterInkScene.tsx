"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { event } from "@/lib/event";

const stars = [
  [5, 49], [9, 24], [12, 73], [16, 38], [19, 14], [22, 59],
  [25, 30], [28, 10], [30, 48], [33, 69], [35, 22], [39, 12],
  [44, 35], [53, 15], [57, 28], [61, 9], [64, 43], [67, 63],
  [70, 22], [74, 51], [77, 12], [79, 70], [82, 32], [86, 55],
  [89, 17], [92, 70], [95, 40],
] as const;

export default function FooterInkScene() {
  const [visible, setVisible] = useState(false);
  const sceneRef = useRef<HTMLDivElement>(null);
  const creditRef = useRef<HTMLParagraphElement>(null);
  const spotlight = useRef<SVGRadialGradientElement>(null);
  const id = useId();
  const letters = { x: 500, y: 124, textAnchor: "middle", textLength: 946, lengthAdjust: "spacingAndGlyphs" } as const;

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.25) continue;
        if (entry.target === scene) setVisible(true);
        else entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.25 });
    observer.observe(scene);
    if (creditRef.current) observer.observe(creditRef.current);
    return () => observer.disconnect();
  }, []);

  function moveInk(event: PointerEvent<SVGSVGElement>) {
    if (event.pointerType !== "mouse" || !spotlight.current) return;
    const point = new DOMPoint(event.clientX, event.clientY);
    const matrix = event.currentTarget.getScreenCTM();
    if (!matrix) return;
    const { x, y } = point.matrixTransform(matrix.inverse());
    spotlight.current.setAttribute("cx", String(x));
    spotlight.current.setAttribute("cy", String(y));
  }

  return (
    <div ref={sceneRef} className={visible ? "footer-scene is-visible" : "footer-scene"}>
      <svg className="footer-stars" width="100%" height="100%" aria-hidden="true">
          <defs>
            <path id={`${id}-star`} d="M0-5Q.75-.75 5 0Q.75.75 0 5Q-.75.75-5 0Q-.75-.75 0-5Z" />
            <circle id={`${id}-fleck`} r="1.6" />
          </defs>
          {stars.map(([x, y], index) => (
            <use
              key={x}
              href={`#${id}-${index % 3 === 1 ? "fleck" : "star"}`}
              x={`${x}%`}
              y={`${y}%`}
              className={x < 50 ? "footer-star" : "footer-star footer-star-right"}
              style={{ animationDelay: `${(index % 7) * 60}ms` }}
            />
          ))}
      </svg>
      <div className="footer-engraving" aria-hidden="true">
        <Image className="footer-engraving-art" src="/logos/charminar-footer.webp" alt="" width={977} height={829} sizes="(max-width: 600px) 75vw, 440px" />
      </div>
      <h2 className="footer-wordmark" aria-label={event.name}>
        <svg viewBox="0 0 1000 148" aria-hidden="true" onPointerEnter={moveInk} onPointerMove={moveInk}>
          <defs>
            <linearGradient id={`${id}-ink`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0">
              <stop stopColor="#173a70" />
              <stop offset=".52" stopColor="#35617d" />
              <stop offset="1" stopColor="#94611b" />
            </linearGradient>
            <radialGradient ref={spotlight} id={`${id}-spotlight`} gradientUnits="userSpaceOnUse" cx="500" cy="75" r="260">
              <stop stopColor="white" />
              <stop offset=".28" stopColor="white" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="148">
              <rect width="1000" height="148" fill={`url(#${id}-spotlight)`} />
            </mask>
          </defs>
          <text {...letters}>AGENT<tspan className="footer-wordmark-x">X</tspan></text>
          <text {...letters} className="footer-wordmark-reveal" fill={`url(#${id}-ink)`} mask={`url(#${id}-mask)`}>AGENT<tspan>X</tspan></text>
        </svg>
        <span>Bharat Buildathon</span>
      </h2>
      <nav className="footer-links" aria-label="Footer navigation">
        <Link href="/about-agentx">Event overview</Link>
        <Link href="/#tracks">Tracks</Link>
        <Link href="/#sponsors">Sponsors</Link>
        <Link href="/#faq">FAQs</Link>
        <Link href="/#contact-us">Contact</Link>
      </nav>
      <p ref={creditRef} className="footer-credit">
        <span>made with</span>{" "}
        <span className="footer-credit-heart" role="img" aria-label="love">❤️</span>{" "}
        <span>by <strong>BacktoBase X CodeViveks</strong></span>
      </p>
    </div>
  );
}
