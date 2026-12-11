import type { Metadata } from "next";
import EventHeader from "@/components/EventHeader";
import FooterInkScene from "@/components/FooterInkScene";
import SocialChallengeCardBuilder from "@/components/SocialChallengeCardBuilder";
import { event } from "@/lib/event";

export const metadata: Metadata = {
  title: "Social Media Challenge | AgentX Bharat Buildathon",
  description: "Create, preview, and download your AgentX Bharat Buildathon participant card.",
};

export default function SocialMediaChallengePage() {
  const registrationOpen = event.registrationUrl.length > 0;

  return (
    <div className="site site-field-notes social-challenge-page">
      <a className="skip-link" href="#main">Skip to content</a>
      <EventHeader registrationOpen={registrationOpen} />
      <main id="main" className="social-challenge-main" tabIndex={-1}>
        <SocialChallengeCardBuilder />
      </main>
      <footer id="footer" className="site-footer section-wrap"><FooterInkScene /></footer>
    </div>
  );
}
