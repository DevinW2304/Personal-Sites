import Link from "next/link";
import { EMAIL, GITHUB, LINKEDIN, RESUME_PDF } from "@/lib/site";
import { buildEdge, SCENE_W } from "@/lib/ridges";

// One low ridge, so the page ends at the foot of the mountains.
const EDGE = buildEdge(42, SCENE_W, 140);

export function SiteFooter() {
  return (
    <footer className="mt-24 text-[#e6ecf5]">
      <svg
        viewBox={`0 0 ${SCENE_W} 140`}
        preserveAspectRatio="none"
        className="-mb-px block h-16 w-full md:h-24"
        aria-hidden="true"
      >
        <path d={EDGE} style={{ fill: "var(--ridge-6)" }} />
      </svg>
      <div style={{ background: "var(--ridge-6)" }}>
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-6 md:px-8">
          <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
            <li><a className="underline underline-offset-4 hover:decoration-2" href={`mailto:${EMAIL}`}>Email</a></li>
            <li><a className="underline underline-offset-4 hover:decoration-2" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a className="underline underline-offset-4 hover:decoration-2" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a className="underline underline-offset-4 hover:decoration-2" href={RESUME_PDF} target="_blank" rel="noopener noreferrer">Resume (PDF)<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><Link className="underline underline-offset-4 hover:decoration-2" href="/accessibility/">Accessibility settings</Link></li>
            <li><Link className="underline underline-offset-4 hover:decoration-2" href="/privacy/">Privacy</Link></li>
          </ul>
          <p className="mt-6 text-base text-[#c9d4e6]">&copy; {new Date().getFullYear()} Devin Washington</p>
        </div>
      </div>
    </footer>
  );
}
