const eventDate = { day: "20", month: "February", year: "2027" } as const;

export const event = {
  name: "AgentX Bharat Buildathon",
  host: "BacktoBase",
  coHost: "Code Viveks, SVIT",
  coHostStatus: "Co-host",
  date: `${eventDate.day} ${eventDate.month} ${eventDate.year}`,
  dateParts: eventDate,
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
    },
    {
      number: "02",
      title: "Agentic Workflows",
      description: "Connect tools and decisions into an agentic workflow that handles a real, repeatable business task.",
      example: "A routine task. A considered sequence of actions.",
    },
  ],
} as const;

export const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Tracks", "tracks"],
  ["Workshop", "workshop"],
  ["Schedule", "schedule"],
  ["FAQ", "faq"],
] as const;

