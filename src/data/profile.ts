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
  name: "Josh Cohen",
  monogram: "JC",
  headline: "Software Engineer · Full-Stack, UX-Focused",
  subtitle:
    "Designing and building user-facing software end to end, from web apps and workflow automation to a robotics simulation and a mobile game.",
  availability: "Open to new opportunities",
  // TODO: replace with city/region you want public, or remove the field entirely.
  location: "United States",
  about: [
    "Software engineer with a UX/UI design background and hands-on experience across API programming and integration, full-stack development, and research-driven product development, grounded in a Cognitive Science Specialization in Design and Interaction. Working at the intersection of human-centered design and technical implementation to turn user needs into intuitive, functional software.",
    "Most recently built a web-based onboarding, offboarding, and change-request management system at GoCloud, integrating front-end interfaces with back-end services and database architecture to support automated user workflows. Skilled at translating complex requirements into clear, efficient user experiences with a focus on usability, scalability, and real-world application.",
    "Currently building Skrunkle, a mobile puzzle game in Unity and C#, as a solo developer and designer. It pairs a pure C# rules engine covered by hundreds of automated tests with a breadth-first-search solver and a procedural level generator that produced over 1,000 solver-verified levels, all wrapped in a polished, accessible mobile experience.",
    "Also built Lab Cell Agent, a simulated robotic lab workcell in Python and PyBullet. Plain-language requests become plans that a layered safety validator checks before the robot moves, injected faults are detected and recovered, and a React and FastAPI dashboard shows it all live.",
    "Strong front-end foundation in HTML, CSS, JavaScript, and TypeScript, working primarily in React, Next.js, and Tailwind. Comfortable across the development environment with Docker, npm, Git, and Claude Code, and experienced in integrating back-end systems, databases, and Microsoft Graph API. Design-led and research-driven approach: identifying what needs to change in an application, working out the right direction across styling, structure, and functionality, then implementing and iterating quickly with AI-assisted development. Also fluent in Adobe Creative Cloud and Microsoft Office, and currently going deeper into LLM-driven development to push workflow automation and system usability further.",
    "Seeking software engineering roles in full-stack, front-end, or UX engineering, where I can design and build practical, interactive systems as part of a collaborative team.",
  ],
  facts: [
    { label: "Role", value: "Software Engineer · Full-Stack, UX-Focused" },
    { label: "Education", value: "University of California, San Diego" },
    { label: "Degree", value: "B.S. Cognitive Science" },
    { label: "Specialization", value: "Design & Interaction" },
    { label: "Stack", value: "TypeScript · React · Python · C#" },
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
      summary: "Building responsive, accessible interfaces with a strong vanilla-web foundation.",
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "State-Driven UI Logic",
        "Component-Driven Interfaces",
      ],
    },
    {
      title: "API & Back-End Integration",
      summary: "Wiring front-ends to backend services so the right thing happens behind the screen.",
      items: [
        "REST APIs",
        "Microsoft Graph API",
        "Back-End Service Integration",
        "Database Integration",
      ],
    },
    {
      title: "Game & Systems Programming",
      summary: "Building testable game logic, search algorithms, and polished interactive feel.",
      items: [
        "C#",
        "Unity",
        "Breadth-First Search",
        "Procedural Generation",
        "Test-Driven Development",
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
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "C#",
    "React",
    "Next.js",
    "Tailwind",
    "Unity",
    "WSL",
    "Docker",
    "npm",
    "Git",
    "VS Code",
    "Claude Code",
    "Figma",
    "Microsoft Graph API",
    "Python",
    "Microsoft Office",
    "Photoshop",
    "Premiere",
  ],
  experience: [
    {
      role: "DevOps: UX/UI Designer & Front-End Developer",
      org: "GoCloud Inc.",
      location: "Miami, FL · Remote",
      timeframe: "February 2026 - June 2026",
      bullets: [
        "Built a web-based onboarding, offboarding, and change-request system with state-driven UI logic, improving usability and workflow efficiency while supporting product validation and investor presentations.",
        "Supported provisioning across 50+ client companies, reducing each request from 15 to 40 minutes of manual user creation, licensing, and credential handoff down to seconds.",
        "Collaborated with a back-end developer and lead software engineer to integrate front-end components with a Spring Boot back-end, PostgreSQL database, and Microsoft Graph API for automated user management.",
        "Developed the front-end with Next.js, React, and TypeScript, orchestrated the full multi-service stack with Docker Compose, and used Claude Code to refine features and streamline development.",
        "Began developing AI-enhanced features to automate and scale onboarding and offboarding workflows.",
      ],
    },
    {
      role: "Operations Team Intern",
      org: "GoCloud Inc.",
      location: "Miami, FL · Remote",
      timeframe: "June 2024 - September 2024",
      bullets: [
        "Worked with the operations team on automated onboarding and offboarding workflows using the Rewst platform.",
        "Researched and prototyped custom workflow solutions to streamline IT operations and reduce manual processing effort.",
      ],
    },
  ],
  education: [
    {
      school: "University of California, San Diego",
      degree: "B.S. Cognitive Science, Specialization in Design and Interaction",
      location: "San Diego, CA",
      timeframe: "September 2023 - September 2025",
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
