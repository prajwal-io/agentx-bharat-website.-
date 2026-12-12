import type { Metadata, Viewport } from "next";
import { Agentation } from "agentation";
import Script from "next/script";
import { event } from "@/lib/event";
import "./globals.css";
import "./finish.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  title: `${event.name} | ${event.city} · ${event.date}`,
  description: `A buildathon exploring AI voice agents, AI video mentoring, and open innovation. ${event.city}, ${event.date}.`,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: event.name,
    description: `${event.theme} ${event.city} · ${event.date}.`,
    type: "website",
    images: ["/logos/agentx-bharat.png"],
  },
};

export const viewport: Viewport = { themeColor: "#f5f2e9", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body><Script id="homepage-entrance" strategy="beforeInteractive">{`(() => {
    if (location.pathname !== "/") return;

    const navigation = performance.getEntriesByType("navigation")[0];
    const reload = navigation?.type === "reload";
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;

    if (reload) {
      history.scrollRestoration = "manual";
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    }

    if (!motion.matches && navigation?.type !== "back_forward" &&
        (reload || ((!location.hash || location.hash === "#home") && window.scrollY < 16))) {
      root.classList.add("hero-intro-ready");
    }

    function start() {
      if (reload) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }

      if (
        motion.matches ||
        navigation?.type === "back_forward" ||
        (location.hash && location.hash !== "#home") ||
        (!reload && window.scrollY >= 16)
      ) {
        root.classList.remove("hero-intro-ready");
        if (reload) history.scrollRestoration = "auto";
        return;
      }

      const interaction = new AbortController();
      const options = { signal: interaction.signal };
      let frame = 0;

      function finish() {
        cancelAnimationFrame(frame);
        interaction.abort();
        root.classList.remove("hero-intro-active", "hero-intro-ready");
        if (reload) history.scrollRestoration = "auto";
      }

      function play() {
        if (document.hidden) return;
        document.removeEventListener("visibilitychange", play);
        frame = requestAnimationFrame(() => {
          frame = requestAnimationFrame(() => {
            root.classList.add("hero-intro-active");
            if (reload) window.scrollTo({ top: 0, behavior: "instant" });
          });
        });
      }

      window.addEventListener("pagehide", finish, options);
      window.addEventListener("hashchange", finish, options);
      document.addEventListener("pointerdown", finish, options);
      window.addEventListener("wheel", finish, { ...options, passive: true });
      window.addEventListener("keydown", (event) => {
        if (event.key === "Escape" || event.key === "Tab") finish();
      }, options);
      motion.addEventListener("change", finish, options);
      document.addEventListener("animationend", (event) => {
        if (event.animationName === "launch-card-end") finish();
      }, options);

      if (document.hidden) document.addEventListener("visibilitychange", play, options);
      else play();
    }

    if (document.readyState === "complete") start();
    else window.addEventListener("pageshow", start, { once: true });
  })();`}</Script>{children}{process.env.NODE_ENV === "development" && <Agentation useHashLocation appName="AgentX Bharat Buildathon" />}</body></html>;
}
