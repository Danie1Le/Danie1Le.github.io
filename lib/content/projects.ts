export interface Project {
  title: string;
  description: string;
  images: string[];
  alt?: string;
  objectPosition?: string;
  tech: string[];
  github?: string;
  live?: string;
  /** Link text for a demo that is not the real system, e.g. "Live demo (simulated)". */
  liveLabel?: string;
  /** A film about the project, opened in a new tab: on the project's own site, or in public/media/ when it has none. */
  film?: string;
}

export const isVideo = (url: string) => url.endsWith(".mp4");
export const isPdf = (url: string) => url.endsWith(".pdf");

export const projects: Project[] = [
  {
    title: "FieldTrack",
    description: "Real-time fleet telemetry in .NET: 2,000 readings a second sustained, nothing lost across 10 forced crashes in a separate 500-a-second run, alerts in the browser in 97 ms (p95), and an MCP agent that answers fleet questions from live data.",
    images: ["/FieldTrack.png"],
    alt: "FieldTrack asset page with a truck's route, its engine temperature and fuel charts, and an overheat alert",
    tech: ["C#", ".NET", "Angular", "PostgreSQL", "MQTT", "Terraform"],
    github: "https://github.com/Danie1Le/FieldTrack",
    live: "https://danie1le.github.io/FieldTrack/",
    liveLabel: "Live demo (simulated)",
    film: "https://danie1le.github.io/FieldTrack/media/fieldtrack-film.mp4",
  },
  {
    title: "Dropoff",
    description: "A delivery marketplace with three Spring Boot services over Kafka: order from an Austin merchant and watch the courier deliver it live on a map.",
    images: ["/Dropoff.png"],
    alt: "Grafana dashboard of order throughput during a k6 load test",
    tech: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Redis", "Docker"],
    github: "https://github.com/Danie1Le/Dropoff",
    live: "https://danie1le.github.io/Dropoff/",
    liveLabel: "Live demo (simulated)",
    film: "https://danie1le.github.io/Dropoff/media/dropoff-explained.mp4",
  },
  {
    title: "OpenScope",
    description: "A C++20 oscilloscope engine scripted over SCPI, with a live React display: 60 fps across 4 channels at 1 MS/s and 1-hour soaks with nothing dropped.",
    images: ["/OpenScope.png"],
    alt: "OpenScope capture of a sine wave where the trigger catches an injected glitch",
    tech: ["C++", "Python", "React", "TypeScript"],
    github: "https://github.com/Danie1Le/openscope",
    live: "https://danie1le.github.io/openscope/",
    liveLabel: "Live demo (simulated)",
    film: "https://danie1le.github.io/openscope/media/openscope-film.mp4",
  },
  {
    title: "Rocket Telemetry Monitor",
    description: "A streaming pipeline that watches simulated launch-vehicle telemetry and raises alerts. Measured on AWS EKS: 2,000 readings/s sustained for 10 minutes, and no stored readings lost across 21 forced processor-pod deletions in a separate chaos run.",
    images: ["/Telemetry_Monitor.png"],
    alt: "Chart of queue depth and worker replicas during a 10-minute load test",
    tech: ["Java", "Spring Boot", "Python", "AWS", "Kubernetes", "Terraform"],
    github: "https://github.com/Danie1Le/Rocket-Telemetry-Monitor",
    live: "https://danie1le.github.io/Rocket-Telemetry-Monitor/",
    liveLabel: "Live demo (replay)",
    film: "https://danie1le.github.io/Rocket-Telemetry-Monitor/media/telemetry-monitor-film.mp4",
  },
  {
    title: "Halfcourt NBA Predictor",
    description: "Halfcourt publishes a win probability for every NBA game and commits each Pick to git before tip-off, so its live record against a home-team baseline can't be edited after the fact.",
    images: ["/Halfcourt.png"],
    alt: "Halfcourt's Tonight page with the day's Picks and a half-court split 40% to 60% between the Pacers and Cavaliers",
    tech: ["Python", "scikit-learn", "XGBoost", "FastAPI", "React", "GitHub Actions"],
    github: "https://github.com/Danie1Le/NBA-Predict",
    live: "https://danie1le.github.io/NBA-Predict/",
    film: "https://danie1le.github.io/NBA-Predict/media/halfcourt.mp4",
  },
  {
    title: "Interview Quest",
    description: "A free study app that turns system design interview prep into daily quests: 27 video Steps, a built-in whiteboard for mock designs, and a NeetCode checklist that syncs across devices when you sign in.",
    images: ["/Interview_Quest.png"],
    alt: "Interview Quest's Today page with a 3D study room, the XP bar and the day's three quests",
    tech: ["React", "TypeScript", "Three.js", "Vite", "Tailwind CSS", "Supabase"],
    github: "https://github.com/Danie1Le/interview-quest",
    live: "https://danie1le.github.io/interview-quest/",
    film: "https://danie1le.github.io/interview-quest/media/interview-quest-film.mp4",
  },
  {
    title: "Terminal-Sessions",
    description: "A Windows and macOS desktop app that shows, as dots at the screen edge, whether each Claude Code and Codex session is working, done or needs approval, with a panel that lists them all and lets you read any session and approve or reply to Claude Code ones.",
    images: ["/Terminal_Sessions.png"],
    alt: "Frame from the Terminal-Sessions film: \"Hover the edge. Every session, in one panel.\" beside the Sessions panel listing Claude Code and Codex sessions that need approval, are done or are working",
    tech: ["Electron", "TypeScript", "Claude Code"],
    github: "https://github.com/Danie1Le/Terminal-Sessions",
    film: "/media/terminal-sessions.mp4",
  },
  {
    title: "Dr. Mole",
    description: "AI-powered mobile app for detecting skin cancer over time. Placed 3rd in Health & Wellness track and 6th overall at HackUP.",
    images: ["/Dr_Mole.png"],
    objectPosition: "50% 28%",
    tech: ["React Native", "FastAPI", "Python", "PyTorch", "Groq", "Hugging Face"],
    github: "https://github.com/chengenli9/HackUP/tree/main",
    live: "https://devpost.com/software/mr-mole#updates",
  },
  {
    title: "Job Application Tracker",
    description: "Web application to track job applications faster and stay organized.",
    images: ["/Job Application Tracker.png"],
    tech: ["React", "TypeScript", "PostgreSQL", "Google Auth"],
    live: "https://job-application-tracker-delta-eight.vercel.app/dashboard",
  },
  {
    title: "DinnaSwipe",
    description: "Group restaurant recommendation app with a location-based search with 500+ restaurants and player voting system.",
    images: ["/DinnaSwipe.png"],
    tech: ["React Native", "TypeScript", "PostgreSQL", "Overpass API"],
    github: "https://github.com/Matttran7/Food-Finder",
  },
  {
    title: "AI ChatBot",
    description: "Medical training chatbot that helps nursing students practice diagnostic skills using retrieval-augmented generation.",
    images: ["/Ai chatBot.png"],
    tech: ["Flask", "HTML/CSS/JS", "LangChain", "GitHub Actions", "Jest"],
  },
  {
    title: "Expense Tracker",
    description: "Web app to manage and visualize expenses, with real-time sync and interactive charts.",
    images: ["/Expense budget.png"],
    tech: ["HTML/CSS/JS", "Firebase"],
    live: "https://danie1le.github.io/Expense-Budget/",
  },
  {
    title: "Type Racer",
    description: "Typing speed game with real-time feedback and customizable word lists.",
    images: ["/Type Racer.png"],
    tech: ["HTML/CSS/JS"],
    live: "https://danie1le.github.io/Type-Racer/",
  },
  {
    title: "Up the River Down the River",
    description: "Android card game with dynamic scorekeeping and team collaboration.",
    images: ["/UptheRiverDowntheRiver.png"],
    tech: ["Java", "Android Studio"],
    github: "https://github.com/divPak9876/UpDownRiver",
  },
  {
    title: "Wind Turbine Project",
    description: "Arduino-powered wind turbine model with LED indicators for wind speed.",
    images: ["/turbine1.jpg", "/turbine2.jpg"],
    alt: "Arduino wind turbine model",
    objectPosition: "center",
    tech: ["C++", "Arduino"],
    live: "/Media1.mp4",
  },
];
