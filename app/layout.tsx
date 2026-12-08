import type { Metadata, Viewport } from "next";
import { Agentation } from "agentation";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  title: "AgentX Bharat Buildathon | Hyderabad · 20 February 2027",
  description: "A buildathon for practical AI agents and agentic workflows serving real Indian businesses. Hyderabad, 20 February 2027.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "AgentX Bharat Buildathon",
    description: "Build AI agents for real Indian businesses. Hyderabad · 20 February 2027.",
    type: "website",
    images: ["/logos/agentx-bharat.png"],
  },
};

export const viewport: Viewport = { themeColor: "#f5f2e9", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}{process.env.NODE_ENV === "development" && <Agentation endpoint="http://localhost:4747" useHashLocation appName="AgentX Bharat Buildathon" />}</body></html>;
}
