import type { Metadata } from "next";
import EventHeader from "@/components/EventHeader";
import FooterInkScene from "@/components/FooterInkScene";
import SocialChallengeCardBuilder from "@/components/SocialChallengeCardBuilder";

export const metadata: Metadata = {
  title: "Social Media Challenge | AgentX Bharat Buildathon",
  description: "Create, preview, and download your AgentX Bharat Buildathon participant card.",
};

export default function SocialMediaChallengePage() {
  return (
    <div className="site site-field-notes social-challenge-page">
      <a className="skip-link" href="#main">Skip to content</a>
      <EventHeader registrationOpen={false} />
      <main id="main" className="social-challenge-main">
        <SocialChallengeCardBuilder />
      </main>
      <footer className="site-footer section-wrap"><FooterInkScene /></footer>
    </div>
  );
}
