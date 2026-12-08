export type ProblemStatement = {
  id: string;
  title: string;
  description: string;
  context?: string;
  objective?: string;
  requirements?: readonly string[];
};

export type EventTrack = {
  number: string;
  title: string;
  description: string;
  example: string;
  icon: {
    src: string;
    variant: "voice" | "workflow";
  };
  problemStatements: readonly ProblemStatement[];
};

export const event = {
  name: "AgentX Bharat Buildathon",
  host: "BacktoBase",
  coHost: "Code Viveks, SVIT",
  coHostStatus: "Co-host",
  date: "20 February 2027",
  city: "Hyderabad, India",
  theme: "Build AI agents for real Indian businesses.",
  registrationUrl: "",
  venue: "To be announced",
  tracks: [
    {
      number: "01",
      title: "AI Voice Agents for Small Businesses",
      description: "Build a voice agent that helps a local business respond, understand, and take the next useful step.",
      example: "A customer calls. The business stays present.",
      icon: {
        src: "/icons/voice-agent-ink.png",
        variant: "voice",
      },
      problemStatements: [],
    },
    {
      number: "02",
      title: "Agentic Workflows",
      description: "Connect tools and decisions into an agentic workflow that handles a real, repeatable business task.",
      example: "A routine task. A considered sequence of actions.",
      icon: {
        src: "/icons/agentic-workflow-simple.png",
        variant: "workflow",
      },
      problemStatements: [],
    },
  ] satisfies readonly EventTrack[],
} as const;

export const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Tracks", "tracks"],
  ["Workshop", "workshop"],
  ["Schedule", "schedule"],
  ["FAQ", "faq"],
] as const;
