export const SITE_URL = "https://devinwashington.xyz";
export const EMAIL = "devin.washington.eto@gmail.com";
export const RESUME_PDF = "/assets/Devin_Washington_Resume.pdf";
export const GITHUB = "https://github.com/DevinW2304";
export const LINKEDIN = "https://www.linkedin.com/in/devin-washington-8a73111b8/";

export const INQUIRY_MAILTO =
  `mailto:${EMAIL}?subject=Website%20inquiry&body=` +
  encodeURIComponent(
    "Hi Devin,\n\nWho the site is for (your name or business):\n\nWhat you need it to do:\n\nTimeline:\n\nSites you like (optional):\n"
  );

export const NAV_LINKS = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#resume", label: "Resume" },
  { href: "/#freelance", label: "Freelance" },
  { href: "/#contact", label: "Contact" },
] as const;

export type ProjectObject = "basketball" | "grocery-bag" | "magnifier" | "eye" | "gift";

export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  kind: string;
  description: string;
  tags: string[];
  object: ProjectObject;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** "cover" fills the frame; "contain" sits on a tinted panel (phone screens, logos). */
    fit: "cover" | "contain";
    panel?: string;
  };
  primary: ProjectLink;
  secondary?: ProjectLink;
  /** A page on this site that explains how the project works. */
  details?: ProjectLink;
};

export const PROJECTS: Project[] = [
  {
    slug: "biq",
    title: "BIQ",
    kind: "Personal project, basketball analytics",
    description:
      "A site that scores NBA players with a rating model I built, then lays the results out in dashboards, leaderboards, and side-by-side comparisons. The hard part was making a lot of numbers readable. Next.js front end, FastAPI back end.",
    tags: ["Next.js", "TypeScript", "FastAPI"],
    object: "basketball",
    image: {
      src: "/img/biqScreen.jpg",
      alt: "BIQ home page: the current top-rated player with four rating scores, beside player search",
      width: 1600,
      height: 850,
      fit: "cover",
    },
    primary: { label: "Live site", href: "https://biq-mind.vercel.app/", external: true },
    secondary: { label: "Source", href: "https://github.com/DevinW2304/biq-frontend", external: true },
    details: { label: "How it works", href: "/projects/biq/" },
  },
  {
    slug: "wholefoods",
    title: "Whole Foods Mobile Experience",
    kind: "UX case study, mobile web",
    description:
      "A mobile grocery flow (browsing, cart, checkout, order tracking) backed by a small JSON data API and later a Supabase order system. I led a six-person team through three sprints, owning the data layer and front-end integration.",
    tags: ["JavaScript", "Supabase", "Figma"],
    object: "grocery-bag",
    image: {
      src: "/img/demoScreen2.webp",
      alt: "Home and shop screen of the grocery app, with category chips and featured items",
      width: 966,
      height: 1748,
      fit: "contain",
      panel: "#dcefdc",
    },
    primary: { label: "Read the case study", href: "/projects/wholefoods-case-study/" },
  },
  {
    slug: "symbol-table",
    title: "Symbol Table Visualizer",
    // TODO(devin): add your role (solo or team) to the kind line.
    kind: "Developer tool, web",
    description:
      "Shows how a program's symbol tables, scopes, and runtime frames change as code executes, with a graph view and a tabular breakdown. Built in React for a programming languages course, then kept going.",
    tags: ["React", "JavaScript"],
    object: "magnifier",
    image: {
      src: "/img/symbol-table.jpg",
      alt: "Symbol Table Visualizer: the project intro above a code editor with an Analyze Code button",
      width: 1440,
      height: 900,
      fit: "cover",
    },
    primary: { label: "Live site", href: "https://symbol-table-site.vercel.app/", external: true },
    secondary: { label: "Source", href: "https://github.com/DevinW2304/symbol-table-site", external: true },
  },
  {
    slug: "accessibility-lab",
    title: "Accessibility Lab",
    kind: "Accessibility, this site",
    description:
      "A page for trying color-vision simulations, contrast, text size, and motion settings. Whatever you set there carries across the rest of this site.",
    tags: ["React", "Next.js", "WCAG"],
    object: "eye",
    image: {
      src: "/img/accessibility-lab.jpg",
      alt: "The Accessibility Lab page with options for color vision, blur, and text size",
      width: 1200,
      height: 750,
      fit: "cover",
    },
    primary: { label: "Open the lab", href: "/accessibility/" },
  },
  {
    slug: "giftguide",
    title: "Gift Guide",
    kind: "Android app",
    description:
      "An Android app for narrowing down gift ideas through a short guided flow instead of endless list-scrolling. Kotlin and Jetpack Compose.",
    tags: ["Kotlin", "Jetpack Compose", "Room"],
    object: "gift",
    image: {
      src: "/img/giftguide-logo.jpg",
      alt: "Gift Guide app icon",
      width: 512,
      height: 512,
      fit: "contain",
      panel: "#ffffff",
    },
    primary: { label: "Read the case study", href: "/projects/giftguide/" },
    secondary: { label: "Source", href: "https://github.com/DevinW2304/GiftGuide", external: true },
  },
];
