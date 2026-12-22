export type SkillGroup = {
  title: string;
  summary: string;
  items: string[];
};

export type ExperienceItem = {
  role: string;
  org: string;
  location?: string;
  timeframe: string;
  summary?: string;
  bullets?: string[];
};

export type EducationItem = {
  school: string;
  degree: string;
  location?: string;
  timeframe: string;
  gpa?: string;
  focus?: string;
};

export type Profile = {
  name: string;
  monogram: string;
  headline: string;
  subtitle: string;
  availability: string;
  location: string;
  about: string[];
  facts: { label: string; value: string }[];
  skills: SkillGroup[];
  tools: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  contact: {
    email: string;
    linkedin?: string;
    github?: string;
  };
};

/**
 * Edit this object to personalize the Introduction tab.
 * Every field is wired into a UI component, no markup changes needed.
 */
export const profile: Profile = {
  name: "Joshua Cohen",
  monogram: "JC",
  headline: "Software Engineer · Full-Stack, UX/UI",
  subtitle:
    "I design and ship polished, user-facing software end to end: an IT provisioning platform used across 50+ companies, a live puzzle game with 1,030 solver-verified levels, and a self-correcting robotics simulation.",
  availability: "Open to new opportunities",
  // TODO: replace with city/region you want public, or remove the field entirely.
  location: "United States",
  about: [
    "Full-stack software engineer with a UX focus and a B.S. in Cognitive Science (Design & Interaction) from UC San Diego. I ship user-facing products end to end, design for how software feels to use, and prove it works with test-driven engineering.",
    "At GoCloud, I led UX/UI design and front-end development of ServiceDesk, an onboarding, offboarding, and change-request platform in Next.js, React, and TypeScript. The platform cuts each provisioning request across 50+ client companies from 15 to 40 minutes down to seconds. Working with the back-end and lead engineers, I also shipped full-stack features across a Java 21 Spring Boot API, PostgreSQL, and a Node.js Microsoft Graph service, including a per-user audit trail and an automated account-termination cascade.",
    "I designed and shipped Skrunkle, a cozy puzzle game in Unity and C# (17,000+ lines), now live in the browser on phone and desktop, with iOS and Android versions in development. Its rules engine is pure C# with zero Unity dependencies, covered by 700 automated tests, and a breadth-first-search solver and seeded procedural generator produced 1,030 levels across 23 chapters, every one verified solvable. I built it with Claude Code as a pair programmer: I set the design direction, made the art and gameplay decisions, and playtested, and the AI wrote much of the code under my direction.",
    "I also engineered Lab Cell Agent, a simulated robotic lab workcell in Python and PyBullet. Plain-language requests become plans that a layered safety validator checks before the robot moves, and across 200 seeded scenarios it detected 100% of injected faults with zero false alarms, all shown live on a React and FastAPI dashboard.",
    "Day to day I work in TypeScript, React, and Next.js on the front end, Java, Python, and Node.js on the back end, and C# in Unity, with Git, Docker, and test-first development throughout. My approach is design-led: work out what needs to change and why, then implement and iterate quickly.",
    "Seeking software engineering roles in full-stack, front-end, or UX engineering, where I can design and build practical, interactive systems as part of a collaborative team.",
  ],
  facts: [
    { label: "Role", value: "Software Engineer · Full-Stack, UX/UI" },
    { label: "Education", value: "University of California, San Diego" },
    { label: "Degree", value: "B.S. Cognitive Science" },
    { label: "Specialization", value: "Design & Interaction" },
    { label: "Stack", value: "TypeScript · React · Java · Python · C#" },
    { label: "Status", value: "Open to new opportunities" },
  ],
  skills: [
    {
      title: "UX/UI Design",
      summary: "Designing interfaces grounded in human-centered principles and real user needs.",
      items: [
        "Prototyping",
        "Form Design",
        "Design Systems",
        "Usability Evaluation",
        "Human-Centered Design",
      ],
    },
    {
      title: "Front-End Development",
      summary: "Building responsive, accessible interfaces with state-driven logic.",
      items: [
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "State-Driven UI Logic",
        "Component-Driven Interfaces",
      ],
    },
    {
      title: "Back-End & APIs",
      summary: "Services, data, and integrations that make the right thing happen behind the screen.",
      items: [
        "Java & Spring Boot",
        "PostgreSQL & Flyway",
        "Node.js",
        "FastAPI",
        "REST APIs",
        "Microsoft Graph API",
      ],
    },
    {
      title: "Testing & Quality",
      summary: "Writing the test first, then the feature, so behavior stays predictable.",
      items: [
        "Test-Driven Development",
        "JUnit",
        "Vitest",
        "pytest",
        "NUnit",
        "Integration Testing",
      ],
    },
    {
      title: "Game & Systems Programming",
      summary: "Testable game logic, search algorithms, and polished interactive feel.",
      items: [
        "C#",
        "Unity",
        "Breadth-First Search",
        "Procedural Generation",
      ],
    },
    {
      title: "Robotics Simulation & AI",
      summary: "Simulated robots that check their plans and recover from faults.",
      items: [
        "Python",
        "PyBullet",
        "Plan Validation",
        "Fault Injection & Recovery",
        "Claude API Tool Use",
      ],
    },
    {
      title: "Design & Interaction Research",
      summary: "Cognitive science applied to designing and evaluating interactive systems.",
      items: [
        "Interaction Design",
        "User Behavior Analysis",
        "Cognitive Science Methods",
        "Iterative Evaluation",
      ],
    },
  ],
  tools: [
    "TypeScript",
    "JavaScript",
    "Python",
    "Java",
    "C#",
    "HTML",
    "CSS",
    "React",
    "Next.js",
    "Tailwind",
    "Node.js",
    "Spring Boot",
    "FastAPI",
    "PostgreSQL",
    "Unity",
    "PyBullet",
    "Microsoft Graph API",
    "Docker",
    "Git",
    "GitHub Actions",
    "npm",
    "WSL",
    "VS Code",
    "Claude Code",
    "Figma",
    "Photoshop",
    "Premiere",
    "Microsoft Office",
  ],
  experience: [
    {
      role: "DevOps: UX/UI Designer & Front-End Developer",
      org: "GoCloud Inc.",
      location: "Miami, FL · Remote",
      timeframe: "February 2026 - June 2026",
      bullets: [
        "Led UX/UI design and front-end development of ServiceDesk, an onboarding, offboarding, and change-request platform in Next.js, React, and TypeScript, with state-driven forms that adapt to each request type; featured in product validation and investor demos.",
        "Helped automate provisioning for 50+ client companies, cutting each request from 15 to 40 minutes of manual account setup, licensing, and credential handoff down to seconds.",
        "Partnered with the back-end and lead engineers on a Java 21 Spring Boot REST API, PostgreSQL (Flyway migrations), and a Node.js Microsoft Graph service, shipping a per-user audit trail and an automated account-termination cascade.",
        "Drove test-driven, AI-assisted development in Claude Code: wrote failing JUnit and Vitest tests before each feature, validated generated code against them, and restored the front-end test suite to green.",
        "Began developing AI-enhanced features to automate and scale onboarding and offboarding workflows.",
      ],
    },
    {
      role: "Operations Team Intern",
      org: "GoCloud Inc.",
      location: "Miami, FL · Remote",
      timeframe: "June 2024 - September 2024",
      bullets: [
        "Automated client onboarding and offboarding workflows on the Rewst platform with the operations team.",
        "Researched, troubleshot, and prototyped custom workflow solutions to streamline IT operations and reduce manual processing effort.",
      ],
    },
  ],
  education: [
    {
      school: "University of California, San Diego",
      degree: "B.S. Cognitive Science, Specialization in Design and Interaction",
      location: "San Diego, CA",
      timeframe: "September 2023 - September 2025",
      gpa: "GPA 3.535 · Major GPA 3.741 · Provost Honors (four quarters)",
      focus:
        "Focused on designing and evaluating interactive systems by understanding user behavior through a cognitive science lens. The specialization was project-driven, with each one moving research findings directly into working prototypes. That same research-to-implementation loop drives the systems I ship today.",
    },
    {
      school: "College of San Mateo",
      degree: "Associate in Arts in Psychology for Transfer",
      location: "San Mateo, CA",
      timeframe: "August 2021 - May 2023",
      focus:
        "Psychology and communication studies on a deliberate transfer track to UCSD's Cognitive Science major with the Specialization in Design and Interaction, building foundations in human behavior and communication that now anchor my UX/UI and front-end work.",
    },
  ],
  contact: {
    email: "jcohendev@gmail.com",
    linkedin: "https://linkedin.com/in/josh-cohen-dev",
    github: "https://github.com/jcohen-dev",
  },
};
