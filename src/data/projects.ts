export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  github: string | null;
  live: string;
  image: string;
  year: string;
  challenges: string;
  learned: string;
}

const projects: Project[] = [
  {
    slug: "uncommon-attendance",
    title: "Uncommon Attendance",
    category: "Employment project / Uncommon.org",
    description:
      "A staff time-tracking application with live check-in/out, presence tracking and timesheet reporting.",
    problem:
      "The application brings team check-in/out, live presence and timesheet history into one interface.",
    solution:
      "My work included the React/TypeScript interface and migration from Firebase to Convex. Four core serverless functions handle checkIn, checkOut, getOnlineUsers and getUserHistory.",
    features: [

      "Live check-in and check-out",
      "Dashboard with real-time presence indicators",
      "Weekly and monthly attendance views",
      "Session-based timesheets",
      "Responsive interface for mobile and desktop",
    ],
    technologies: ["React", "TypeScript", "Convex", "Real-time Presence", "Vercel"],
    github: null,
    live: "https://uncommonattendance.vercel.app",
    image: "/images/uncommon.png",
    year: "2026",
    challenges:
      "Migrating the backend required mapping the attendance workflow into Convex functions and keeping the interface aligned with the new data layer.",
    learned:
      "This project taught me how to design for real-time collaboration, manage state across disconnected clients, and make architectural decisions that keep code maintainable as features grow.",
  },
  {
    slug: "suburbia-skates",
    title: "Suburbia Skates",
    category: "Portfolio build (not commissioned)",
    description:
      "A skateboarding brand website with a product showcase, responsive layout, and modern e-commerce UI patterns.",
    problem:
      "This portfolio build explores an animated skateboard product showcase. It is not a commissioned client website.",
    solution:
      "I designed and built a responsive brand site with a focus on visual impact and smooth navigation. The site uses Next.js for fast page loads and a clean component architecture for easy content updates.",
    features: [
      "Product showcase with image galleries",
      "Responsive design optimized for mobile",
      "Fast page loads with Next.js optimization",
      "Brand storytelling through layout and motion",
      "Clean component architecture",
    ],
    technologies: ["React", "Next.js", "Responsive Design", "E-commerce"],
    github: null,
    live: "https://suburbia-skates.vercel.app",
    image: "/images/Suburbian.png",
    year: "2025",
    challenges:
      "Balancing visual density with performance was the main challenge. Skateboarding culture demands bold imagery, but too many large images would tank load times.",
    learned:
      "I learned how to optimize image-heavy sites, structure e-commerce layouts, and make design decisions that serve both aesthetics and usability.",
  },
  {
    slug: "bakers-inn",
    title: "Bakers Inn",
    category: "Portfolio build (not commissioned)",
    description:
      "A bakery brand website built with React and TypeScript, featuring a modern UI and responsive layout as a portfolio exercise.",
    problem:
      "A portfolio website exercise using the Bakers Inn brand as a design subject. This was not commissioned by or affiliated with Bakers Inn.",
    solution:
      "I built a clean, fast brand site with React and TypeScript. The focus was on clear typography, appetizing visuals, and a layout that guides visitors toward contacting or visiting the bakery.",
    features: [
      "Brand-focused landing page",
      "Menu and services showcase",
      "Contact information and location details",
      "Responsive design for all devices",
      "Fast load times with optimized assets",
    ],
    technologies: ["React", "TypeScript", "Modern UI", "Vercel"],
    github: null,
    live: "https://bakersinn.vercel.app",
    image: "/images/bakers%20inn.png",
    year: "2025",
    challenges:
      "Making a bakery website feel premium without over-designing it. The goal was elegance through simplicity, which is harder than it sounds.",
    learned:
      "This project reinforced the value of restraint in design. Sometimes the best interface is the one that gets out of the way.",
  },
  {
    slug: "africa-boxing-hub",
    title: "Africa Boxing Hub",
    category: "Portfolio build (not commissioned)",
    description:
      "A sports and events platform for African boxing, built with React and Next.js for fast content delivery and responsive access.",
    problem:
      "A portfolio exercise exploring how boxing events, news and fighter information could be organised. It is not a commissioned platform.",
    solution:
      "I built a responsive content platform with Next.js for fast page loads and SEO. The site organizes events, news, and fighter profiles in a way that's easy to navigate on any device.",
    features: [
      "Event listings and announcements",
      "News and articles section",
      "Responsive design for mobile-first access",
      "Fast page loads with Next.js SSG",
      "Clean information architecture",
    ],
    technologies: ["React", "Next.js", "Responsive Design", "Vercel"],
    github: null,
    live: "https://africa-boxing-hub.vercel.app",
    image: "/images/africa.png",
    year: "2025",
    challenges:
      "Structuring the content model so it scales from a few events to hundreds without making the navigation feel cluttered.",
    learned:
      "I learned how to design content-heavy sites that stay navigable, and how Next.js static generation helps with both performance and SEO.",
  },
  {
    slug: "scrubworx-cleaning",
    title: "Scrubworx Cleaning",
    category: "Portfolio build (not commissioned)",
    description:
      "A landing page for a cleaning services business, designed to convert visitors into customers with clear messaging and a strong call to action.",
    problem:
      "A portfolio exercise exploring a cleaning-service landing page and clear enquiry paths. It is not paid client work.",
    solution:
      "I built a focused landing page with React and TypeScript. The design prioritizes clarity: what they do, why they're trustworthy, and how to contact them. No unnecessary pages or distractions.",
    features: [
      "Service descriptions with clear value propositions",
      "Trust signals and social proof",
      "Prominent contact call-to-action",
      "Mobile-optimized responsive design",
      "Fast load times",
    ],
    technologies: ["React", "TypeScript", "Landing Page", "Vercel"],
    github: null,
    live: "https://scrubworx-cleaning-website.vercel.app",
    image: "/images/scrubworx.png",
    year: "2025",
    challenges:
      "The challenge was making a single-page site feel complete without being thin. Every section needed to earn its place.",
    learned:
      "This project taught me how to write copy that converts and design layouts that guide attention without relying on complexity.",
  },
  {
    slug: "techconnect",
    title: "TechConnect",
    category: "Portfolio build (not commissioned)",
    description:
      "A tech community platform built with React and Next.js, connecting developers and tech enthusiasts through shared content and events.",
    problem:
      "A portfolio exercise exploring content, resources and events for a technology community. It is not a commissioned community platform.",
    solution:
      "I built a streamlined community platform with Next.js that focuses on content discovery and event engagement. The interface is clean and fast, making it easy for members to find what matters.",
    features: [
      "Event listings and community calendar",
      "Content sharing and discovery",
      "Member profiles and networking",
      "Responsive design for on-the-go access",
      "Fast content delivery with Next.js",
    ],
    technologies: ["React", "Next.js", "Full-Stack", "Vercel"],
    github: null,
    live: "https://techconnect-two.vercel.app",
    image: "/images/techconnect.png",
    year: "2025",
    challenges:
      "Designing an information architecture that works for both casual browsers and active community members who need quick access to specific content.",
    learned:
      "I learned how to build platforms that serve diverse user needs, and how to structure data models that support community features without becoming overly complex.",
  },
];

export default projects;
