export type ProjectLink = {
  kind: "github" | "figma" | "demo" | "case_study" | "other";
  url: string;
  label?: string;
};

export type ProjectGalleryItem = {
  src: string;
  caption: string;
  alt?: string;
  title?: string;
};

export type ProjectPlace = {
  src: string;
  name: string;
  note: string;
  /** Part of the picture that stays in view while its window is narrow: 0 is left, 100 is right. */
  focus?: number;
  /** The window that is open when the card opens. Without one, it is the first. */
  opensFirst?: boolean;
};

export type Project = {
  id: string;
  title: string;
  kind?: string;
  year?: string;
  summary: string;
  what_it_does: string;
  role: string;
  role_detail?: string;
  tools: string[];
  outcomes?: string[];
  links?: ProjectLink[];
  /**
   * Optional path to a screenshot. Drop a file into /public/images/ and set
   * `image: "/images/your-screenshot.png"`. Until then the card uses a
   * generated placeholder so the layout still feels finished.
   */
  image?: string;
  /**
   * Optional vertical stack of additional screenshots shown inside the project
   * modal under the hero image. Each item gets a short caption rendered below
   * the shot. Use this when one project has multiple views worth showing.
   */
  gallery?: ProjectGalleryItem[];
  /**
   * "phones" sets tall phone screens in a 2x2, each beside its text. The default
   * is one full-width picture per row with the text below.
   */
  galleryLayout?: "phones";
  /** Optional looping strip of tall art windows (37:60 pictures) under the walkthrough, one open at a time. */
  places?: ProjectPlace[];
  /**
   * Whether this project is shown publicly on the site. Defaults to true if
   * omitted. Set to false to keep an entry in this file (so the content isn't
   * lost) without rendering its card.
   */
  published?: boolean;
  /**
   * Lifecycle marker. When set to "in_progress", the card and modal hero
   * render an "IN PROGRESS" pill so visitors know the project is actively
   * being built and screenshots haven't landed yet. "live" renders a "LIVE"
   * pill for a shipped project that visitors can use now.
   */
  status?: "in_progress" | "live";
  /**
   * Optional overrides for the generated PlaceholderImage when no `image` is
   * supplied. `text` replaces the default initials; `hueA`/`hueB` (0-360)
   * pin the gradient mesh to a specific palette instead of hashing the title;
   * `gradient` is an art-direction escape hatch and, when set, fully replaces
   * the generated background-image (hueA/hueB are ignored).
   */
  placeholder?: {
    text?: string;
    hueA?: number;
    hueB?: number;
    gradient?: string;
    textSizeClass?: string;
  };
};

/**
 * Add new projects by appending objects to this array.
 * No JSX or component changes needed. The UI consumes this list directly.
 */
export const projects: Project[] = [
  {
    id: "skrunkle",
    title: "Skrunkle",
    kind: "Mobile Puzzle Game",
    year: "2026",
    status: "live",
    summary:
      "A cozy, colorful puzzle game I designed and shipped in Unity 6.6 and C#, with 1,000 levels across 26 chapters, every one proven solvable, and 789 automated rules tests. A scrunkly cat with magnetic powers moves one tile at a time, and after every move its magnet pulls metal objects in straight lines. Collect every coin and piece of scrap without pulling in a bomb. Status: live on web; iOS and Android in development.",
    what_it_does:
      "Shipped a browser version that plays on phone and desktop: swipe or tap to move, or use WASD and the arrow keys. iOS and Android versions are in development.\n\nEvery move is a small puzzle: after the cat steps, its magnet pulls the nearest metal object in each straight line toward it. Walls and crates block the pull, and an object shields whatever sits behind it. Collect every coin without pulling in a bomb. The rules are simple to learn, and every pull can be predicted from what is on screen, so difficulty comes from puzzle design rather than luck or timers.\n\nThe game ships 1,000 levels in 26 story chapters, each a stop on Skrunkle's journey away from home and back again. The first 20 are handcrafted teaching levels that introduce one idea at a time, followed by generated levels that keep getting harder, with a tougher level at the end of every chapter.\n\nAround the puzzle sits a complete mobile game: a main menu and chapter map, hints, undo and restart, a cosmetics shop, crash-safe saves, sound, haptics, and accessibility options. Ads are optional and only ever player-chosen.\n\nThe source code is private; the public showcase repo holds the shipped build and the README.",
    role: "Solo Developer & Designer",
    role_detail:
      "Solo Developer & Designer · Skrunkle\n\nDesigned the mechanic, levels, art direction, and UI, and playtested throughout. All gameplay rules live in a pure C# library with no Unity dependency, covered by 789 automated tests that run from the command line, while a separate Unity layer handles presentation for portrait touch play.\n\nWrote a breadth-first-search solver that proves every level solvable and drives the hint button, and a seeded level generator that rates difficulty from solver metrics and rejects rotated or mirrored duplicates. The art is authored as a code-drawn browser mockup and exported to sprites with headless Chromium, so it stays easy to restyle. Tweening and audio are hand-rolled and synthesized with no third-party packages, and saves are crash-safe through an atomic write and a backup copy. Shipped the WebGL build with keyboard controls and a custom web page, gated by automated privacy and size checks before publishing.\n\nBuilt with AI pair-programming in Claude Code: I designed the gameplay, architecture, and specs, and verified the generated code with automated tests and hands-on playtesting.",
    tools: [
      "Unity 6",
      "C#",
      "WebGL",
      "URP 2D",
      "uGUI",
      "Input System",
      "NUnit",
      ".NET CLI",
      "Objective-C",
      "HTML/CSS",
      "Node.js",
      "Git",
      "Claude Code",
    ],
    outcomes: [
      "Shipped to the web, playable on phone and desktop",
      "1,000 levels across 26 story chapters, all verified solvable",
      "789 automated tests on a pure C# rules engine",
      "iOS and Android releases in development",
    ],
    links: [
      { kind: "demo", url: "https://jcohen-dev.github.io/skrunkle/", label: "Play in browser" },
      { kind: "github", url: "https://github.com/jcohen-dev/skrunkle", label: "Showcase repo" },
    ],
    image: "/images/skrunkle-cover-cozy.webp",
    galleryLayout: "phones",
    gallery: [
      {
        src: "/images/skrunkle-cozy-home-level.webp",
        alt: "Skrunkle gameplay screen: the cat on a tiled board with coins, bombs, a crate and walls, a coin tracker above and Undo, Restart, Hint and Assist buttons below",
        title: "Playing a level.",
        caption:
          "Highlighted tiles show what the magnet can reach, so every move is predictable from what is on screen. The coin tracker fills as coins are collected.",
      },
      {
        src: "/images/skrunkle-menu-level-12.webp",
        alt: "Skrunkle main menu with the logo, the cat mascot, the coin count and Level and Chapters buttons",
        title: "Main menu.",
        caption:
          "One tap to the next level, with chapters, the shop, and settings close by. The cat's tail is a fur-colored U magnet.",
      },
      {
        src: "/images/skrunkle-cozy-home-solved.webp",
        alt: "Solved screen with the cheering cat, a coin reward, an optional Double coins button, a Continue button and Replay and Map buttons",
        title: "Solving a level.",
        caption:
          "A celebratory win card with the first-solve coin reward, which the player can choose to double by watching an ad. Coins are spent in the shop on cosmetic skins, hats, and board themes.",
      },
      {
        src: "/images/skrunkle-shop-rainbow.webp",
        alt: "Shop screen on the Boards tab: the cat in the dark blue Midnight skin on a sample of the pastel Rainbow board, above a grid of board looks with coin prices and a Buy button",
        title: "Cosmetics shop.",
        caption:
          "Skins, hats, and board themes, each with a live preview before any coins are spent. Here the cat wears the Midnight skin while trying out the Rainbow board.",
      },
    ],
    places: [
      { src: "/images/skrunkle-levels/01-home-v2.webp", name: "Cozy Home", note: "Chapter 1 · Levels 1–20", focus: 3 },
      { src: "/images/skrunkle-levels/02-attic-v2.webp", name: "Dusty Attic", note: "Chapter 2 · Levels 21–40", focus: 100 },
      { src: "/images/skrunkle-levels/03-garden-v2.webp", name: "Sunny Garden", note: "Chapter 3 · Levels 41–60", focus: 3 },
      { src: "/images/skrunkle-levels/04-treehouse-v2.webp", name: "Treehouse", note: "Chapter 4 · Levels 61–80", focus: 50 },
      { src: "/images/skrunkle-levels/05-garden-gate-v2.webp", name: "Ivy Courtyard", note: "Chapter 5 · Levels 81–100", focus: 22 },
      { src: "/images/skrunkle-levels/06-puddle-lane-v2.webp", name: "Puddle Lane", note: "Chapter 6 · Levels 101–140", focus: 0 },
      { src: "/images/skrunkle-levels/07-market-square-v2.webp", name: "Market Square", note: "Chapter 7 · Levels 141–180", focus: 0 },
      { src: "/images/skrunkle-levels/08-old-train-station-v2.webp", name: "Old Train Station", note: "Chapter 8 · Levels 181–220", focus: 98 },
      { src: "/images/skrunkle-levels/09-clickety-train-v2.webp", name: "Clickety Train", note: "Chapter 9 · Levels 221–260", focus: 89 },
      { src: "/images/skrunkle-levels/10-windmill-fields-v2.webp", name: "Windmill Fields", note: "Chapter 10 · Levels 261–300", focus: 100 },
      { src: "/images/skrunkle-levels/11-berry-woods-v2.webp", name: "Berry Woods", note: "Chapter 11 · Levels 301–340", focus: 100 },
      { src: "/images/skrunkle-levels/12-mushroom-forest-v2.webp", name: "Mushroom Forest", note: "Chapter 12 · Levels 341–380", focus: 100 },
      { src: "/images/skrunkle-levels/13-misty-lake-v2.webp", name: "Misty Lake", note: "Chapter 13 · Levels 381–420", focus: 50 },
      { src: "/images/skrunkle-levels/14-mountain-path-v2.webp", name: "Mountain Path", note: "Chapter 14 · Levels 421–460", focus: 100 },
      { src: "/images/skrunkle-levels/15-snowy-pines-v2.webp", name: "Snowy Pines", note: "Chapter 15 · Levels 461–500", focus: 98 },
      { src: "/images/skrunkle-levels/16-ice-cave-v2.webp", name: "Ice Cave", note: "Chapter 16 · Levels 501–540", focus: 100 },
      { src: "/images/skrunkle-levels/17-hot-springs-village-v2.webp", name: "Hot Springs Village", note: "Chapter 17 · Levels 541–580", focus: 45 },
      { src: "/images/skrunkle-levels/18-seaside-boardwalk-v2.webp", name: "Seaside Boardwalk", note: "Chapter 18 · Levels 581–620", focus: 93 },
      { src: "/images/skrunkle-levels/19-sunny-beach-v2.webp", name: "Sunny Beach", note: "Chapter 19 · Levels 621–660", focus: 3 },
      { src: "/images/skrunkle-levels/20-lighthouse-v2.webp", name: "Lighthouse", note: "Chapter 20 · Levels 661–700", focus: 98 },
      { src: "/images/skrunkle-levels/21-shipwreck-cove-v2.webp", name: "Shipwreck Cove", note: "Chapter 21 · Levels 701–740", focus: 40, opensFirst: true },
      { src: "/images/skrunkle-levels/22-deep-blue-sea-v2.webp", name: "Deep Blue Sea", note: "Chapter 22 · Levels 741–780", focus: 100 },
      { src: "/images/skrunkle-levels/23-night-carnival-v2.webp", name: "Night Carnival", note: "Chapter 23 · Levels 781–820", focus: 93 },
      { src: "/images/skrunkle-levels/24-star-observatory-v2.webp", name: "Star Observatory", note: "Chapter 24 · Levels 821–860", focus: 41 },
      { src: "/images/skrunkle-levels/25-moonlit-rooftops-v2.webp", name: "Moonlit Rooftops", note: "Chapter 25 · Levels 861–900", focus: 93 },
      { src: "/images/skrunkle-levels/26-home-again-courtyard-v2.webp", name: "Home Again", note: "Chapter 26 · Levels 901–920", focus: 22 },
      { src: "/images/skrunkle-levels/27-home-again-treehouse-v2.webp", name: "Home Again", note: "Chapter 26 · Levels 921–940", focus: 50 },
      { src: "/images/skrunkle-levels/28-home-again-garden-v2.webp", name: "Home Again", note: "Chapter 26 · Levels 941–960", focus: 50 },
      { src: "/images/skrunkle-levels/29-home-again-attic-v2.webp", name: "Home Again", note: "Chapter 26 · Levels 961–980", focus: 0 },
      { src: "/images/skrunkle-levels/30-home-again-home-v2.webp", name: "Home Again", note: "Chapter 26 · Levels 981–1000", focus: 50 },
    ],
    placeholder: { text: "Skrunkle", hueA: 28, hueB: 180 },
  },
  {
    id: "lab-cell-agent",
    title: "Lab Cell Agent",
    kind: "Robotics Simulation",
    year: "2026",
    status: "live",
    summary:
      "A simulated robotic lab workcell that checks its own plans and recovers from faults. A robot arm moves microplates between a plate hotel, liquid handler, incubator, and plate reader in PyBullet. Plain-language requests become plans that a safety validator checks before anything moves, and a live dashboard shows faults being detected and recovered: 100% detected across 200 seeded scenarios.",
    what_it_does:
      "Type a request such as \"run plate P1 through dispense, incubate, and read\". A planner turns it into a structured, step-by-step plan, and a layered validator checks every step against the lab's rules: names, where each plate is, which station may do what, and parameter ranges. An unsafe plan is rejected before the robot moves, and the errors go back to the planner, which gets up to three attempts to fix it.\n\nOnce a plan is accepted, a Franka Panda arm carries real-size microplates between the four stations in a physics simulation. Faults can be injected on purpose (a dropped plate, a busy station, a misplaced plate, or an unsafe plan), and the cell detects each one and recovers or escalates. In 200 seeded scenarios every injected fault was detected, with 81.5% full success and zero false alarms.\n\nOne command starts a live dashboard that shows the plan being checked, the robot camera, the plates, and a timeline of every event. The cell, robot and camera are all simulated; nothing here controls real hardware.\n\nThere is also a version anyone can try in a browser, with nothing to install and no account. It runs the same Python planner, validator and recovery logic inside the page, and you can cause problems while the robot is working. A short guided demo tells the whole story, from a caught mistake to a dropped plate and its recovery. Its 3D view is an animation of the run rather than a physics simulation, and its planner follows written rules rather than live AI.",
    role: "Solo Developer",
    role_detail:
      "Solo Developer · Lab Cell Agent\n\nDesigned and built the whole system in Python: the PyBullet workcell, the plan validator and repair loop, the fault injector and recovery logic, and a seeded metrics harness. The default planner is offline and rule-based, and an opt-in Claude planner (tool use with structured output) sits behind the same validator; it has been tested on replayed responses, not yet against the live API.\n\nBuilt the dashboard in React and FastAPI, with server-sent events that replay after a reload, an MJPEG robot view, and localhost-only security guards. It follows the system light or dark theme and reflows down to a phone screen. Every claim in the README is mapped to a test, a metrics file, or a demo command.",
    tools: [
      "Python",
      "PyBullet",
      "FastAPI",
      "React",
      "TypeScript",
      "Server-Sent Events",
      "pytest",
      "uv",
      "Three.js",
      "Pyodide",
      "Claude API",
      "GitHub Actions",
      "Claude Code",
    ],
    outcomes: [
      "100% of injected faults detected across 200 seeded scenarios",
      "81.5% full success with 0 false alarms",
      "Unsafe plans rejected before any motion, then repaired",
    ],
    links: [
      { kind: "demo", url: "https://jcohen-dev.github.io/lab-cell/", label: "Try it in your browser" },
      { kind: "github", url: "https://github.com/jcohen-dev/lab-cell", label: "Showcase repo" },
    ],
    image: "/images/labcell-web-cover.png",
    gallery: [
      {
        src: "/images/labcell-web-safety.png",
        alt: "The browser version: a white and teal robot arm among plate shelves, a liquid handler, an incubator and a plate reader, with a card reading Caught a mistake before the robot moved",
        title: "Try it in your browser.",
        caption:
          "Type a request in everyday words, or press Watch the demo. Here the first plan would have warmed a plate for 3 hours when the limit is 2, so the safety check sent it back to be fixed.",
      },
      {
        src: "/images/labcell-web-drop.png",
        alt: "A close-up in the browser version after a dropped plate: the plate lies on the bench and a card says the sensors noticed that it never arrived",
        title: "Cause a problem.",
        caption:
          "Drop a plate, block a machine or swap two plates, even while the robot is working. The cell notices, and either recovers or stops safely and says why.",
      },
      {
        src: "/images/labcell-web-dark.png",
        alt: "The browser version in dark mode, close up on a glowing incubator with a plate inside, and a card reading Warm P2 in the incubator",
        title: "Get closer.",
        caption:
          "The close-up view glides to wherever the work is happening, in light or dark mode.",
      },
    ],
    placeholder: { text: "Lab Cell", hueA: 180, hueB: 220 },
  },
  {
    id: "it-request-form",
    title: "GoCloud ServiceDesk",
    kind: "Internal Tool",
    year: "2026",
    summary:
      "Onboarding, offboarding, and change-request platform that cuts each provisioning request from 15 to 40 minutes down to seconds across 50+ client companies. I led its UX/UI design and front-end: a state-driven UI over automated back-end integrations.",
    what_it_does:
      "Replaces disconnected, manual request flows with a single web-based interface for managing user onboarding, offboarding, and change requests across IT and operations. State-driven UI logic adapts the form based on request type, surfacing only the relevant fields. Back-end integrations automate downstream actions through a Spring Boot service, a PostgreSQL database, and Microsoft Graph API.\n\nBuilt to support both day-to-day operations and product validation milestones, including investor presentations at GoCloud.\n\nAcross 50+ client companies, it cuts each request from 15 to 40 minutes of manual user creation, licensing, and credential handoff down to seconds.",
    role: "UX/UI Designer & Front-End Developer",
    role_detail:
      "DevOps: UX/UI Designer & Front-End Developer · GoCloud Inc.\n\nLed interface design and front-end development, translating complex IT and operations requirements into a cohesive, state-driven UI. Delivered full-stack features alongside the back-end and lead engineers across the Spring Boot API, PostgreSQL, and the Microsoft Graph service, including a per-user audit trail and an automated account-termination cascade. Drove a test-first workflow, writing failing JUnit and Vitest tests before each feature and validating AI-generated code against them in a spec-driven Claude Code workflow.\n\nBegan extending the system with AI-enhanced features to automate and scale lifecycle workflows.",
    tools: [
      "Next.js",
      "React",
      "TypeScript",
      "Spring Boot",
      "Java",
      "PostgreSQL",
      "Node.js",
      "Express",
      "Microsoft Graph API",
      "Docker",
      "nginx",
      "npm",
      "Git",
      "Claude Code",
    ],
    outcomes: [
      "Provisioning for 50+ client companies",
      "Each request cut from 15 to 40 minutes to seconds",
      "Used for product validation and investor demos",
    ],
    // TODO: add real links once you decide what to publish (case-study
    // writeup, demo video, internal wiki page, etc.).
    links: [],
    image: "/images/gocloud-servicedesk-cover-2.png",
    gallery: [
      {
        src: "/images/gocloud-all-requests-light.png",
        alt: "All Requests inbox in the light theme, before the change request is filed, showing status filter chips and two prior approved requests on file for this employee",
        title: "Inbox view for all requests.",
        caption:
          "All requests across companies in one place, with filters for company, status, and type. Designed for approvers to quickly review, accept, or reject requests. The app has light and dark themes and follows the computer's setting.",
      },
      {
        src: "/images/gocloud-new-request-dark.png",
        alt: "New Request form on the General Information step with Microsoft 365 connected and a prior request alert for the selected employee",
        title: "Creating a new request.",
        caption:
          "Selecting a request type shows only the fields relevant to that form, with required inputs varying by request. The Microsoft 365 connection is active, and existing requests for the employee are detected for autofill.",
      },
      {
        src: "/images/gocloud-autofill-dark.png",
        alt: "Device and Infrastructure step with an Autofilled from prior termination request confirmation toast and prefilled phone, MAC, and laptop fields",
        title: "Autofill from previous requests.",
        caption:
          "User credentials, groups and lists, devices, and infrastructure details carry over from the most recent request, reducing repeated input and speeding up the process.",
      },
      {
        src: "/images/gocloud-review-submit-dark.png",
        alt: "Review Your Request summary screen with a Draft saved confirmation toast and full request details listed for final review",
        title: "Review before submission.",
        caption:
          "A full summary of the request, with progress saved as a draft to prevent data loss while completing the form. Once confirmed, the request can be submitted.",
      },
      {
        src: "/images/gocloud-my-requests-light.png",
        alt: "My Requests list in the light theme, with a Request submitted successfully toast and the new Change Request showing Submitted status at the top of the table",
        title: "After submission.",
        caption:
          "The request appears in 'My Requests' for the submitting user with a submitted status badge, indicating it's ready for approval.",
      },
    ],
  },
  {
    id: "project-afg",
    title: "Project AFG",
    kind: "Dark Fantasy RPG",
    year: "2026",
    status: "in_progress",
    // Hidden for now; set to true (or remove) to show again.
    published: false,
    summary:
      "A dark fantasy RPG built around consequence-driven gameplay, where player choices have lasting weight. Top-down, turn-based, and focused on risk, tension, and deliberate decision-making, built to feel immersive, challenging, and rewarding. Currently in development with a small team.",
    what_it_does:
      "Project AFG unfolds across multiple interconnected regions, each with its own enemies and environmental storytelling. Rather than resetting mistakes, the game systems are designed to carry them forward and shape the experience.\n\nProgression is intentionally deliberate with limited ability to save checkpoints. Players are encouraged to commit to decisions and respond to the consequences rather than undo them.\n\nThe tone emphasizes atmosphere, uncertainty, and exploration. The world is built to feel layered and reactive, where outcomes feel earned, carry lasting consequences, and influence what comes next.\n\n\"Project AFG\" remains a working title during development.",
    role: "UX/UI Designer, Front-End Developer & Game Designer",
    role_detail:
      "UX/UI Designer, Front-End Developer & Game Designer · Project AFG\n\nWorking with a small team on a code-only GameMaker (GML) setup. Leading interface and HUD design, contributing to systems implementation, and shaping the feel of progression and turn-based combat readability. Iterating with GameMaker and Claude Code.",
    tools: [
      "GameMaker",
      "GML",
      "Aseprite",
      "Photoshop",
      "Figma",
      "Git",
      "Claude Code",
    ],
    outcomes: [],
    links: [],
    placeholder: {
      text: "AFG",
      gradient: [
        "radial-gradient(at 22% 28%, hsla(355, 60%, 22%, 0.28) 0px, transparent 85%)",
        "radial-gradient(at 78% 72%, hsla(28, 85%, 32%, 0.32) 0px, transparent 90%)",
        "radial-gradient(at 82% 22%, hsla(278, 50%, 24%, 0.3) 0px, transparent 90%)",
        "radial-gradient(at 8% 90%, hsla(15, 55%, 18%, 0.3) 0px, transparent 85%)",
        "linear-gradient(135deg, #100805, #030201)",
      ].join(", "),
    },
  },
  {
    id: "untitled-rpg",
    title: "Untitled",
    kind: "Story-Driven RPG",
    year: "2026",
    status: "in_progress",
    // Hidden for now; set to true (or remove) to show again.
    published: false,
    summary:
      "A story-driven turn-based RPG featuring top-down isometric exploration, a pixel-art overworld, and illustrated character portraits during dialogue. Focused on expressive combat, strong narrative pacing, and a cohesive visual identity. Currently in early development with a small team.",
    what_it_does:
      "Untitled is focused on captivating character design, an immersive world, and an emotionally gripping, ultimately triumphant story. The overworld is hand-crafted, with exploration tied to character moments and key story beats.\n\nCombat is built around strategic team building, with party tactics adapting to varying enemy types and abilities. Each team has a leader who provides a specific buff, influencing how the rest of the party is structured and built, with distinct visuals and animation.\n\nThe story spans past, present, and future, exploring struggle and overcoming, identity and love, and change, with an overall sense of hope.\n\n\"Untitled\" is a working name while the project develops.",
    role: "UX/UI Designer, Front-End Developer & Game Designer",
    role_detail:
      "UX/UI Designer, Front-End Developer & Game Designer · Untitled\n\nWorking with a small team on a Godot 4 setup. Leading interface and HUD design, contributing to systems implementation, and shaping the feel of progression, dialogue flow, and turn-based combat readability. Iterating with Godot 4, Aseprite and Claude Code.",
    tools: [
      "Godot 4",
      "GDScript",
      "Aseprite",
      "Clip Studio Paint",
      "Figma",
      "Git",
      "Claude Code",
    ],
    outcomes: [],
    links: [],
    placeholder: {
      text: "Untitled",
      textSizeClass: "text-5xl",
      gradient: [
        "radial-gradient(at 28% 30%, hsla(222, 65%, 26%, 0.42) 0px, transparent 88%)",
        "radial-gradient(at 78% 72%, hsla(212, 50%, 18%, 0.45) 0px, transparent 88%)",
        "radial-gradient(at 55% 18%, hsla(210, 30%, 88%, 0.1) 0px, transparent 75%)",
        "linear-gradient(135deg, #0a0e1a, #020306)",
      ].join(", "),
    },
  },
];
