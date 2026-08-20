export type Certification = {
  title: string;
  issuer: string;
  year: string;
  link?: string;
};

export type CurrentlyItem = {
  label: string;
  items: string[];
};

export type BlogPost = {
  title: string;
  summary: string;
  date: string;
  tag: string;
  link?: string;
};

export const certifications: Certification[] = [
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp",
    year: "2023",
    link: "https://www.freecodecamp.org/learn/2022/responsive-web-design/",
  },
  {
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    year: "2023",
    link: "https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/",
  },
  {
    title: "Front End Development Libraries",
    issuer: "freeCodeCamp",
    year: "2024",
    link: "https://www.freecodecamp.org/learn/front-end-development-libraries/",
  },
  {
    title: "Back End Development and APIs",
    issuer: "freeCodeCamp",
    year: "2024",
    link: "https://www.freecodecamp.org/learn/back-end-development-and-apis/",
  },
  {
    title: "Software Development Programme",
    issuer: "Uncommon.org",
    year: "2024",
  },
];

export const currently: CurrentlyItem[] = [
  {
    label: "Learning",
    items: [
      "Convex & real-time data modelling",
      "Three.js and React Three Fiber",
      "LLM tooling, RAG and evals",
    ],
  },
  {
    label: "Building",
    items: [
      "Uncommon Attendance — live presence and timesheets",
      "This portfolio — 3D scene and scroll-driven storytelling",
      "Client business sites and internal tools",
    ],
  },
  {
    label: "Looking for",
    items: [
      "Remote full-stack or frontend roles",
      "Freelance product and web builds",
      "Teams shipping AI-assisted workflows",
    ],
  },
];

export const blogPosts: BlogPost[] = [
  {
    title: "Migrating a Firebase app to Convex",
    summary:
      "What changed in the data model, how live queries replaced listeners, and the gotchas around auth and scheduled functions.",
    date: "2025",
    tag: "Build log",
  },
  {
    title: "Scroll-driven 3D with GSAP and React Three Fiber",
    summary:
      "Wiring ScrollSmoother and ScrollTrigger to a rigged character so the camera, bones and DOM move on one timeline.",
    date: "2025",
    tag: "Build log",
  },
  {
    title: "Shipping real-time attendance for a small team",
    summary:
      "Session-based timesheets, weekly and monthly views, and the trade-offs of trusting the client clock.",
    date: "2024",
    tag: "Case study",
  },
];
