import type { ProjectObject as ObjectName } from "@/lib/site";
import { cn } from "@/lib/utils";

const INK = "#14243F";

/** Small hand-drawn-style objects, one per project. Decorative only. */
export function ProjectObject({ name, className }: { name: ObjectName; className?: string }) {
  const common = {
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: INK,
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: cn("project-object", className),
  };

  switch (name) {
    case "basketball":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="27" fill="#F08A3C" />
          <path d="M32 5v54M5 32h54M15 11c11 11 11 31 0 42M49 11c-11 11-11 31 0 42" />
        </svg>
      );
    case "grocery-bag":
      return (
        <svg {...common}>
          <path d="M41 22 47 6" stroke="#F08A3C" strokeWidth="5" />
          <path d="M47 6c3-3 7-2 8 0M47 6c-1-4 1-6 3-6" stroke="#3E8E57" />
          <path d="M11 22h42l-3 36H14z" fill="#8CC084" />
          <path d="M23 22v-5a9 9 0 0 1 18 0v5" />
        </svg>
      );
    case "magnifier":
      return (
        <svg {...common}>
          <rect x="5" y="8" width="44" height="40" rx="5" fill="#E9EEF8" />
          <path d="M13 19h18M13 28h26M13 37h14" />
          <circle cx="43" cy="40" r="11" fill="#BFD3F2" />
          <path d="M51 48l8 8" />
        </svg>
      );
    case "eye":
      return (
        <svg {...common}>
          <path d="M4 32C16 13 48 13 60 32 48 51 16 51 4 32z" fill="#fff" />
          <circle cx="32" cy="32" r="11" fill="#4F74A8" />
          <circle cx="32" cy="32" r="4.5" fill={INK} stroke="none" />
          <circle cx="36" cy="28" r="2" fill="#fff" stroke="none" />
        </svg>
      );
    case "gift":
      return (
        <svg {...common}>
          <rect x="10" y="27" width="44" height="31" rx="3" fill="#E8637A" />
          <rect x="6" y="18" width="52" height="11" rx="3" fill="#F08FA1" />
          <path d="M32 18v40" stroke="#F6C453" strokeWidth="6" />
          <path d="M32 18c-6-10-16-8-13-2 2 3 8 3 13 2zM32 18c6-10 16-8 13-2-2 3-8 3-13 2z" fill="#F6C453" />
        </svg>
      );
  }
}
