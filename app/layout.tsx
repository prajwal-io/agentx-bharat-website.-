import type { Metadata, Viewport } from "next";
import { Agentation } from "agentation";
import Script from "next/script";
import { event } from "@/lib/event";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  title: `${event.name} | ${event.city} · ${event.date}`,
  description: `A buildathon for practical AI agents and agentic workflows serving real Indian businesses. ${event.city}, ${event.date}.`,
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
  return <html lang="en"><body><Script id="homepage-refresh-scroll" strategy="beforeInteractive">{`(() => {
    const navigationEntry = performance.getEntriesByType("navigation")[0];
    if (location.pathname !== "/" || navigationEntry?.type !== "reload") return;
    history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    window.addEventListener("pageshow", () => {
      window.scrollTo({ top: 0, behavior: "instant" });
      requestAnimationFrame(() => { history.scrollRestoration = "auto"; });
    }, { once: true });
  })();`}</Script>{children}{process.env.NODE_ENV === "development" && <Agentation useHashLocation appName="AgentX Bharat Buildathon" />}</body></html>;
}
