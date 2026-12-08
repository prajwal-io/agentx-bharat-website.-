import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Lora, Plus_Jakarta_Sans } from "next/font/google";
import { Agentation } from "agentation";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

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
  return (
    <html lang="en" className={`${plusJakarta.variable} ${lora.variable} ${ibmPlexMono.variable}`}>
      <body>
        {children}
        {process.env.NODE_ENV === "development" && (
          <Agentation endpoint="http://localhost:4747" useHashLocation appName="AgentX Bharat Buildathon" />
        )}
      </body>
    </html>
  );
}
