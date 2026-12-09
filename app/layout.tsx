import type { Metadata, Viewport } from "next";
import { Agentation } from "agentation";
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
  return <html lang="en"><body>{children}{process.env.NODE_ENV === "development" && <Agentation useHashLocation appName="AgentX Bharat Buildathon" />}</body></html>;
}

