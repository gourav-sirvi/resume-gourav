export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string[];
  techStack: string[];
  features: string[];
  architecture: string[];
  challenges: string[];
  githubUrl: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  marks: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
}

export interface SkillDetail {
  name: string;
  level: number; // 1-5 or percentage
  experienceYears: string;
  description: string;
  projectsUsedIn: string[];
}

export interface SkillCategory {
  title: string;
  skills: SkillDetail[];
}

export interface ResumeData {
  personalInfo: {
    name: string;
    fullName: string;
    titles: string[];
    location: string;
    phone: string;
    email: string;
    linkedin: string;
    github: string;
    resumeUrl: string;
  };
  education: EducationItem[];
  projects: Project[];
  experience: ExperienceItem[];
  skills: SkillCategory[];
  certifications: CertificationItem[];
  languages: string[];
  softSkills: string[];
  interests: string[];
}

export const resumeData: ResumeData = {
  personalInfo: {
    name: "Gourav Sirvi",
    fullName: "GOURAV SIRVI",
    titles: ["AI Developer", "Front-End Engineer", "Flutter Developer", "Problem Solver"],
    location: "Umargaon, Gujarat",
    phone: "8200179756",
    email: "gouravsirvi765@gmail.com",
    linkedin: "https://www.linkedin.com/in/sirvi-gourav/", // User's LinkedIn
    github: "https://github.com/gourav-sirvi", // User's GitHub
    resumeUrl: "/profile.pdf", // Standard pdf path
  },
  education: [
    {
      degree: "B.Sc. IT",
      institution: "St. John College, Palghar",
      period: "2023 – 2026",
      marks: "CGPI: 7.82 / 10",
    },
    {
      degree: "HSC (Computer Science)",
      institution: "MBBI College, Umargaon",
      period: "2021 – 2023",
      marks: "64%",
    },
    {
      degree: "SSC",
      institution: "St. Anne's High School, Vasai",
      period: "Passed",
      marks: "58%",
    },
  ],
  projects: [
    {
      id: "smart-mic-pro",
      title: "Notemic Pro",
      tagline: "AI Note & Summary Generator",
      description: [
        "A cross-platform EdTech tool designed to capture live lectures and transform speech into structured resources.",
        "Solves the student's problem of losing focus during long lectures by generating quizzes and summaries offline."
      ],
      techStack: ["Flutter", "Firebase", "Gemini API", "Whisper API", "Speech-to-Text", "Offline Sync"],
      features: [
        "Live speech-to-text transcription powered by Whisper API with low latency.",
        "Automatic generation of formatted lecture summaries and multiple-choice quizzes (MCQs) via Gemini API integration.",
        "Offline-first recording pipeline with background sync that automatically uploads when a network connection is restored.",
        "AI-narrated voiceovers that read back lecture summaries in a natural-sounding synthesized voice.",
        "Multi-role user ecosystem (Teacher Dashboard to push lectures, Student Dashboard to consume and test knowledge)."
      ],
      architecture: [
        "Frontend: Flutter cross-platform architecture (BLoC pattern for state management)",
        "Backend: Firebase (Firestore database for sync, Firebase Authentication, Cloud Storage for audio records)",
        "AI Pipeline: Whisper API (hosted transcription endpoint) + Google Gemini API (orchestration layer for summarization/quiz)"
      ],
      challenges: [
        "Unreliable Class Internet: Resolved by designing an offline SQLite audio queue with service workers syncing data to Firestore upon network recovery.",
        "Audio Transcribing Limits: Implemented audio splitting to transcribe large lectures in 5-minute parallel chunks, merging them seamlessly using LLM context stitching."
      ],
      githubUrl: "https://github.com/gourav-sirvi/notpo",
    },
    {
      id: "air-mouse-ai",
      title: "AirMouse AI",
      tagline: "Virtual Gesture Mouse",
      description: [
        "A computer-vision-based virtual mouse enabling touchless system interaction and cursor movement.",
        "Replaces physical hardware using basic webcam inputs and optimized machine learning pipelines."
      ],
      techStack: ["Python", "Computer Vision", "MediaPipe", "OpenCV", "PyAutoGUI", "Tkinter"],
      features: [
        "Real-time hand landmark tracking (21 keypoints) utilizing optimized MediaPipe models.",
        "Custom mathematical coordinate mapping algorithms mapping hand movements to display dimensions with mouse smoothing.",
        "Full interaction gesture support: Index tip navigation, Pinch-to-click, Double-pinch for double click, Two-finger hold for drag-and-drop, and Multi-finger sweep for scrolling.",
        "Webcam feed calibration overlay adjusting sensitivity threshold in real time.",
        "System wide quick pause/resume trigger to prevent accidental triggers while talking."
      ],
      architecture: [
        "OpenCV capture layer: Obtains real-time frames from system webcam.",
        "MediaPipe processing: Detects hand landmarks and outputs coordinates.",
        "Calibration & Mapping: Normalizes noise and maps screen coordinates using PyAutoGUI.",
        "Control Layer: Translates hand state (open/closed/pinch) into system events."
      ],
      challenges: [
        "Jittery Cursor: Resolved using a Double Exponential Smoothing filter that weights recent movements over historical values, yielding a sub-pixel tracking accuracy.",
        "CPU Overheating: Decreased video capture rate from 60FPS to 30FPS and threaded the MediaPipe interpreter, dropping CPU utilization from 85% to 12%."
      ],
      githubUrl: "https://github.com/gourav-sirvi/gesture-vfx",
    },
    {
      id: "task-lock",
      title: "Task Lock | TrueWorkout",
      tagline: "Productivity & Fitness App",
      description: [
        "A gamified desktop environment that locks distracting applications until physical workout milestones are completed.",
        "Combines digital health management with physical accountability."
      ],
      techStack: ["Electron", "React", "Vite", "TensorFlow.js", "Pose Detection", "Tailwind CSS"],
      features: [
        "Webcam-based pose estimation utilizing TensorFlow.js (MoveNet) running entirely client-side.",
        "Real-time repetition counter tracking push-ups, squats, and crunches with body angle form validation.",
        "Application blocker module (Node.js child process listener) that minimizes or intercepts designated distracting apps (e.g. YouTube, Discord, games) during active lock hours.",
        "Live voice feedback shouting words of encouragement and guiding exercise pose corrections.",
        "Tier-based unlocking system: completion of 10 pushups grants 30 mins of social media usage."
      ],
      architecture: [
        "Electron Container: Provides desktop system level API access to inspect active processes.",
        "React UI: Glassmorphic dashboard to configure applications to block and view metrics.",
        "TensorFlow Pipeline: Core model inference calculating joint-angle vectors (e.g., knee bend, elbow compression)."
      ],
      challenges: [
        "Electron Block Bypass: Users could force quit the process. Addressed by designing a lightweight Node.js background agent spawning a watcher service that auto-reloads Task Lock and retains lock state in encrypted local config file.",
        "False Repetition Counting: Created dynamic state machines requiring full range of movement (e.g. elbow bend < 90° for push-up down-state and > 160° for up-state) to count a single rep."
      ],
      githubUrl: "https://github.com/gourav-sirvi/tasklock",
    },
    {
      id: "editorial-portfolio",
      title: "Mira Solano Portfolio",
      tagline: "Premium Editorial Photographer Showcase",
      description: [
        "A premium, award-winning photographer portfolio that combines a classic newspaper/editorial aesthetic with modern, cutting-edge interactive elements (glassmorphism layouts, custom cursors, animated film grain, and 3D card tilt effects).",
        "Presents high-fidelity photography collections using dual-column broadsheet grids, custom media shaders, and localized layout settings."
      ],
      techStack: ["HTML5", "Vanilla CSS", "JavaScript", "Animations.css", "Responsive.css", "LocalStorage"],
      features: [
        "Newspaper / Editorial Theme: Classic serif-heavy layout with dual-column proportions, dropcaps, kickers, and bylines.",
        "Cinematic Shutter Loader: A lens-inspired camera shutter page loading overlay that reveals content dynamically.",
        "Broadsheet & Darkroom Themes: Immersive light ('broadsheet') and dark ('darkroom') options with localized storage caching.",
        "Micro-Lag Custom Cursor: Dual-ring mouse trailing cursor reacting to clickable headers, anchors, and cards with blending filters.",
        "Sticky Glassmorphism Nav: Scroll-aware blurred floating menu.",
        "Parallax Lead Spread: Immersive hover elevations with radial light leakage from behind printed paper."
      ],
      architecture: [
        "Broadsheet Template: Modular HTML5 semantic layout structure dividing editorials, portfolios, and about directories.",
        "Styling Modules: Highly segmented CSS stylesheets grouping core design tokens, cinematic shutter keyframes, and 4K media queries.",
        "Theme State Machine: Localized JavaScript state controller caching broadsheet/darkroom modes in the browser storage."
      ],
      challenges: [
        "Shutter Blade Mechanics: Coordinating multi-segment shutter CSS rotate/clip pathways to open and close smoothly in synchronization with asset loads.",
        "Realistic Broadsheet Shadows: Implementing micro-interactive radial ambient shadows to simulate light leaking behind editorial paper."
      ],
      githubUrl: "https://github.com/gourav-sirvi/Portfolio.",
      demoUrl: "https://exe12-3.netlify.app/",
    }
  ],
  experience: [
    {
      role: "AI & Front-End Developer",
      company: "Freelance & Academic Projects",
      period: "2024 – Present",
      bullets: [
        "Designed responsive UI/UX layouts for web and mobile applications using Flutter, Next.js, and Tailwind CSS.",
        "Built AI-integrated EdTech workflows combining speech recognition, LLMs (Gemini/GPT), and automated content generation.",
        "Applied prompt engineering techniques to improve the accuracy and task-specific performance of LLM responses.",
        "Implemented cloud-first application architecture using Firebase for scalable, real-time data handling and synchronization."
      ]
    }
  ],
  skills: [
    {
      title: "Programming",
      skills: [
        { name: "Python", level: 5, experienceYears: "3 Years", description: "Built computer vision models (OpenCV, MediaPipe), scripts, and APIs.", projectsUsedIn: ["air-mouse-ai"] },
        { name: "Java", level: 4, experienceYears: "2 Years", description: "Used in academic projects and core OOP study.", projectsUsedIn: [] },
        { name: "C / C++", level: 4, experienceYears: "2 Years", description: "Academics, data structures, and algorithm implementations.", projectsUsedIn: [] },
        { name: "HTML / CSS", level: 5, experienceYears: "3 Years", description: "Standard semantic pages and CSS animation systems.", projectsUsedIn: ["task-lock"] },
        { name: "Dart", level: 5, experienceYears: "2 Years", description: "Language for cross-platform mobile development with Flutter.", projectsUsedIn: ["smart-mic-pro"] }
      ]
    },
    {
      title: "Frameworks",
      skills: [
        { name: "Flutter", level: 5, experienceYears: "2 Years", description: "Cross-platform mobile applications with custom canvas UI and BLoC.", projectsUsedIn: ["smart-mic-pro"] },
        { name: "Next.js", level: 4, experienceYears: "1.5 Years", description: "Server-side rendering, API route structures, and modern SEO web designs.", projectsUsedIn: [] },
        { name: "Tailwind CSS", level: 5, experienceYears: "2.5 Years", description: "Rapid utility classes, responsive grids, and design tokens.", projectsUsedIn: ["task-lock"] }
      ]
    },
    {
      title: "Backend & Tools",
      skills: [
        { name: "Firebase", level: 5, experienceYears: "2 Years", description: "Cloud Firestore, Cloud Functions, Authentication, and Hosting workflows.", projectsUsedIn: ["smart-mic-pro"] },
        { name: "REST APIs", level: 4, experienceYears: "2 Years", description: "API integration, endpoint structures, and asynchronous networking.", projectsUsedIn: ["smart-mic-pro", "air-mouse-ai"] },
        { name: "Git & GitHub", level: 5, experienceYears: "3 Years", description: "Version control, branching strategies, and CI/CD automation pipelines.", projectsUsedIn: ["smart-mic-pro", "air-mouse-ai", "task-lock"] }
      ]
    },
    {
      title: "AI / ML",
      skills: [
        { name: "GPT-4 & Gemini", level: 5, experienceYears: "2 Years", description: "API orchestration, tool use, JSON schema parsing, and agentic workflows.", projectsUsedIn: ["smart-mic-pro"] },
        { name: "Whisper API", level: 4, experienceYears: "1.5 Years", description: "Speech transcribing, audio formats, and voice-to-text systems.", projectsUsedIn: ["smart-mic-pro"] },
        { name: "Prompt Engineering", level: 5, experienceYears: "2 Years", description: "Context framing, few-shot prompting, and validation layers.", projectsUsedIn: ["smart-mic-pro"] },
        { name: "AI Workflow Automation", level: 4, experienceYears: "1.5 Years", description: "Integrating LLMs, OCR systems, and local pose models in custom tools.", projectsUsedIn: ["task-lock", "smart-mic-pro"] }
      ]
    }
  ],
  certifications: [
    {
      name: "Certified Python Developer (Professional Level)",
      issuer: "W3Schools",
      date: "Mar 2024"
    },
    {
      name: "AI for Business Professionals",
      issuer: "HP LIFE / HP Foundation",
      date: "Aug 2025"
    },
    {
      name: "AI for Beginners",
      issuer: "HP LIFE / HP Foundation",
      date: "Aug 2025"
    },
    {
      name: "Introduction to Cybersecurity Awareness",
      issuer: "HP LIFE / HP Foundation",
      date: "Jun 2026"
    },
    {
      name: "Professional Networking for Career Growth",
      issuer: "HP LIFE / HP Foundation",
      date: "Jun 2026"
    }
  ],
  languages: ["English", "Hindi", "Gujarati", "Marathi"],
  softSkills: [
    "Creative thinker",
    "Self-starter",
    "Detail-oriented",
    "Problem solver",
    "Adaptable",
    "Innovative",
    "Tech-savvy",
    "Fast learner",
    "Resourceful",
    "Collaborative",
    "Leadership",
    "Team player",
    "Communicator"
  ],
  interests: ["AI Tools & Automation", "Flutter App Development", "EdTech Platforms", "Front-End Design", "Passive Income Tech Solutions"]
};
