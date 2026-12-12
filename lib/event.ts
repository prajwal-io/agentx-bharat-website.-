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
  registrationUpdatesUrl: "https://wa.me/918106347599?text=Hi%2C%20I%E2%80%99d%20like%20updates%20when%20registration%20opens%20for%20AgentX%20Bharat%20Buildathon.",
  venue: "To be announced",
  tracks: [
    {
      id: "voice-agents",
      number: "01",
      title: "AI Voice Agents for Small Businesses",
      description: "Build a voice agent that helps a local business respond, understand, and take the next useful step.",
      example: "A shop assistant that answers stock questions and reserves items for pickup.",
      icon: "/icons/track-voice-agents-refined.webp",
      directions: [],
    },
    {
      id: "video-mentor-space",
      number: "02",
      title: "AI Video Mentor Space",
      description: "Design an AI video mentor that gives learners clear, personalized explanations and guidance.",
      example: "A learner asks about a concept and gets a short video walkthrough tailored to what they need.",
      icon: "/icons/track-video-mentor-refined.webp",
      directions: [],
    },
    {
      id: "open-innovation",
      number: "03",
      title: "Open Innovation",
      description: "Start with a problem from either of the other tracks, or bring a problem statement of your own. Build an original AI solution and present a working prototype.",
      example: "A multilingual assistant that makes an everyday service easier to understand and use.",
      icon: "/icons/track-open-innovation-refined.webp",
      directions: ["AI voice agents", "AI video mentors", "Your own problem statement"],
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
