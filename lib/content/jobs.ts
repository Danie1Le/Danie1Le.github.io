export interface Job {
  title: string;
  company: string;
  period: string;
  location: string;
  description: string;
  details: string[];
  skills: string[];
  current: boolean;
  poster?: string;
}

export const jobs: Job[] = [
  {
    title: "Software Engineer Intern",
    company: "Framatome",
    period: "June 2026 - Present",
    location: "Lynchburg, VA & Remote",
    description: "AI & Automations Team",
    details: [
      "Flagged compliance errors in engineering documents at 95%+ accuracy, including scanned and rotated pages, by designing and building a Python precheck using Docling and RapidOCR, adding new checks in SQL Server",
      "Fixed 50 UAT defects in daily PRs by reproducing each one with customer testers in Agile sprints on Azure Boards",
      "Caught regressions before release by testing check logic on a 1K-document JSON suite at 86% pytest coverage",
      "Reduced deployment setup from 10 to 4min by automating PR-reviewed releases with Docker and Azure DevOps",
      "Shortened the time to find active compliance checks from 2min to 30s by listing them first in a Vue/TypeScript UI",
      "Resolved an app-wide sign-in bug blocking the first release by tracing its redirect in DevTools in a C#/.NET API"
    ],
    skills: ["Python", "Docling", "RapidOCR", "SQL Server", "pytest", "Docker", "Azure DevOps", "Vue.js", "TypeScript", "C#", ".NET"],
    current: true,
    poster: "/Intern_Project.png",
  },
  {
    title: "Undergraduate Machine Learning Researcher",
    company: "University of Portland",
    period: "Sept 2026 - Present",
    location: "Portland, OR",
    description: "EEG Brain-Computer Interface",
    details: [
      "Achieved 85% accuracy on unseen sessions detecting whether a driver is focusing on sound or sight to steer the team's brain-controlled RC car by preprocessing 8-channel OpenBCI EEG and training a TensorFlow/Keras CNN",
      "Found data leakage behind a reported 98.5% accuracy by re-evaluating it with leave-one-session-out cross-validation",
      "Sped up per-frame predictions from 55 to 4.8ms by calling the Keras model directly in Python"
    ],
    skills: ["Python", "TensorFlow", "Keras", "Deep Learning", "EEG"],
    current: true,
    poster: "/ML_EEG_Research.png",
  },
  {
    title: "Software Engineer (Capstone)",
    company: "Hyster-Yale Materials Handling",
    period: "Sept 2026 - Present",
    location: "Portland, OR",
    description: "HYMH Pedestrian Exclusion",
    details: [
      "Co-developed floor-tape detection at 96.97% pixel IoU by turning tape into keep-out zones in ROS 2 and Isaac Sim",
      "Verified tape masks and Nav2 maps by writing a Python evaluation pipeline with 283 tests",
      "Discovered 768 map cells wrongly marked safe from a mask 1px too thin by running controlled Nav2 costmap tests"
    ],
    skills: ["ROS 2", "Nav2", "Isaac Sim", "Python"],
    current: true,
    poster: "/Hyster_Yale_Capstone.png",
  },
  {
    title: "Computer Science Grader",
    company: "University of Portland",
    period: "Sept 2025 - Dec 2025",
    location: "Portland, OR",
    description: "Graded assignments in Data Structures course",
    details: [
      "Maintained 100% on-time grading delivery by evaluating 25-30 weekly data structures assignments",
      "Improved programming skills for 25 students by providing targeted code review and debugging support"
    ],
    skills: ["Data Structures", "Code Review", "Debugging", "C"],
    current: false,
  },
  {
    title: "Software Engineer Intern",
    company: "ResVR",
    period: "May 2025 - Aug 2025",
    location: "Canada (Remote)",
    description: "Conversational AI & Avatar Systems",
    details: [
      "Cut AI avatar render time 62% by shortening Gemma 3 scripts and video resolution in a FastAPI video pipeline",
      "Raised video completion from about 85% to 95% by adding HeyGen rate-limit handling, throttling and retries"
    ],
    skills: ["Python", "FastAPI", "Gemma 3", "HeyGen", "LLM"],
    current: false,
  },
  {
    title: "Undergraduate Machine Learning Researcher",
    company: "University of Portland",
    period: "Jan 2024 - May 2025",
    location: "Portland, OR",
    description: "Cognitive AI & Agent Simulation",
    details: [
      "Improved AI agent fitness 30% and reward discovery 12% by extending a team genetic algorithm in C#/.NET"
    ],
    skills: ["C#", ".NET", "Machine Learning", "Genetic Algorithms"],
    current: false,
    poster: "/ML_Research.png",
  },
];
