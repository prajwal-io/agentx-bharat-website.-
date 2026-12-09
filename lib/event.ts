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
      id: "voice-agents",
      number: "01",
      title: "AI Voice Agents for Small Businesses",
      description: "Build a voice agent that helps a local business respond, understand, and take the next useful step.",
      example: "A shop assistant that answers stock questions and reserves items for pickup.",
    },
    {
      id: "agentic-workflows",
      number: "02",
      title: "Agentic Workflows",
      description: "Connect tools and decisions into an agentic workflow that handles a real, repeatable business task.",
      example: "A system that reads incoming orders, flags missing details, and updates a dispatch sheet.",
    },
  ],
} as const;

export const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Tracks", "tracks"],
  ["Event details", "schedule"],
  ["FAQ", "faq"],
] as const;
