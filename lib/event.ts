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
      icon: "/icons/track-voice-agents.webp",
      directions: [],
    },
    {
      id: "video-mentor-space",
      number: "02",
      title: "AI Video Mentor Space",
      description: "Design an AI video mentor that gives learners clear, personalized explanations and guidance.",
      example: "A learner asks about a concept and gets a short video walkthrough tailored to what they need.",
      icon: "/icons/track-video-mentor.webp",
      directions: [],
    },
    {
      id: "open-innovation",
      number: "03",
      title: "Open Innovation",
      description: "Choose a problem you care about and prototype an original AI solution with practical value. Any field is open; these are just starting points.",
      example: "A multilingual assistant that makes an everyday service easier to understand and use.",
      icon: "/icons/track-open-innovation.webp",
      directions: ["Education", "Local services", "Accessibility"],
    },
  ],
} as const;

export const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Tracks", "tracks"],
  ["Sponsors", "sponsors"],
  ["Event details", "schedule"],
  ["FAQ", "faq"],
] as const;
