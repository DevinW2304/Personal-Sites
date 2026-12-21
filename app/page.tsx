import type { Metadata } from "next";
import { Fragment } from "react";
import { Download, Mail } from "lucide-react";
import { HeroScene } from "@/components/hero-scene";
import { ProjectCard } from "@/components/project-card";
import { CopyEmailButton } from "@/components/copy-email";
import { ResumePreview } from "@/components/resume-preview";
import { Button } from "@/components/ui/button";
import { EMAIL, GITHUB, INQUIRY_MAILTO, LINKEDIN, PROJECTS, RESUME_PDF, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: "Devin Washington | Software Developer, Data Analyst, UX",
    description:
      "Software development, data analysis, and UX in React, Python, and SQL. Open to full-time and freelance work.",
    images: [{ url: "/img/og-image.jpg", width: 1200, height: 630, alt: "Devin Washington, Software Developer, Data Analyst, UX" }],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Devin Washington",
  url: `${SITE_URL}/`,
  email: `mailto:${EMAIL}`,
  jobTitle: "Software Developer",
  address: { "@type": "PostalAddress", addressLocality: "Blacksburg", addressRegion: "VA" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of North Carolina at Charlotte" },
  knowsAbout: [
    "Front-end development",
    "Data analysis",
    "UX and interaction design",
    "Accessibility",
    "Android development",
    "Human-computer interaction",
  ],
  sameAs: [GITHUB, LINKEDIN],
};

const FACTS = [
  { term: "Based in", detail: "Blacksburg, Virginia" },
  {
    term: "Education",
    detail: "B.A. Computer Science, UNC Charlotte, May 2026. HCI concentration, psychology minor.",
  },
  {
    term: "Experience",
    detail: "Team lead on a six-person, sprint-based product build. Customer-facing roles at IKEA and Food Lion.",
  },
  {
    term: "Day to day",
    detail: "HTML/CSS/JS, React and Next.js, Kotlin and Jetpack Compose, Python, Figma, Supabase and Postgres.",
  },
  { term: "Available for", detail: "Full-time roles and freelance projects." },
];

const SKILLS = [
  { term: "Languages", detail: "JavaScript, Python, Java, Kotlin, Swift, C/C++, HTML and CSS." },
  { term: "Frameworks", detail: "React, Next.js, Node.js, Jetpack Compose, REST APIs." },
  { term: "Data and cloud", detail: "Supabase (Auth and Postgres), MySQL, Vercel." },
  { term: "Practice", detail: "Git, Figma, Android Studio, UX research, usability testing, WCAG accessibility." },
];

/**
 * Items never break inside; on wider screens a line only breaks at a "|".
 * The separators are hidden from screen readers, which hear a pause instead.
 */
function Tagline({ groups }: { groups: string[][] }) {
  return groups.map((group, g) => (
    <Fragment key={g}>
      {g > 0 && <Sep mark="|" />}
      <span className="md:whitespace-nowrap">
        {group.map((item, i) => (
          <Fragment key={item}>
            {i > 0 && <Sep mark="·" />}
            <span className="whitespace-nowrap">{item}</span>
          </Fragment>
        ))}
      </span>
    </Fragment>
  ));
}

function Sep({ mark }: { mark: string }) {
  return (
    <>
      <span className="sr-only">, </span>
      <span aria-hidden="true" className="text-muted-foreground">
        {"\u00a0"}
        {mark}
      </span>{" "}
    </>
  );
}

function FactList({ items, label }: { items: { term: string; detail: string }[]; label?: string }) {
  return (
    <dl className="divide-y-2 border-y-2" aria-label={label}>
      {items.map((f) => (
        <div key={f.term} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
          <dt className="font-bold">{f.term}</dt>
          <dd className="text-muted-foreground">{f.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl scroll-mt-6 px-5 pt-20 md:px-8 md:pt-28">
      <h2 id={`${id}-title`} className="mb-8 md:mb-10">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  const [featured, ...rest] = PROJECTS;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />

      <HeroScene>
        <div className="mx-auto max-w-6xl px-5 pb-6 pt-10 md:px-8 md:pb-12 md:pt-20">
          <div className="max-w-2xl">
            <h1>Devin Washington</h1>
            <p className="mt-5 text-xl leading-relaxed md:text-[1.375rem]">
              <Tagline
                groups={[
                  ["CS Grad (UNC Charlotte)"],
                  ["Software Developer", "Data Analyst", "UX"],
                  ["React", "Python", "SQL"],
                ]}
              />
            </p>
            <p className="mt-4 max-w-xl text-muted-foreground">
              I live in Blacksburg, Virginia, and graduated in 2026 with a concentration in human-computer
              interaction. I&rsquo;m looking for full-time roles in software development, data analysis, or UX,
              and I take on freelance website projects.
              {/* TODO(devin): if true, add "open to remote or hybrid" so recruiters see it without scrolling. */}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href={`mailto:${EMAIL}`}>
                  <Mail aria-hidden="true" data-icon="inline-start" />
                  Email me
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={RESUME_PDF} download="Devin_Washington_Resume.pdf">
                  <Download aria-hidden="true" data-icon="inline-start" />
                  Download resume (PDF)
                </a>
              </Button>
            </div>
          </div>
        </div>
      </HeroScene>

      <Section id="work" title="Selected work">
        <div className="grid gap-10">
          <ProjectCard project={featured} featured />
          <div className="grid gap-10 md:grid-cols-2">
            {rest.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </Section>

      <Section id="about" title="About">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="max-w-prose space-y-5">
            <p>
              I studied computer science because I liked building things, and psychology because I wanted to
              understand the people using them. Most of my work sits where the two overlap: interfaces, Android
              apps, and the front end of the web.
            </p>
            <p>
              Accessibility is a standing part of how I build, not a checklist at the end. This site has its own{" "}
              <a href="/accessibility/" className="text-link underline underline-offset-4 hover:decoration-2">
                accessibility lab
              </a>
              , and the preferences you set there follow you around.
            </p>
            <p>
              Alongside school I&rsquo;ve worked customer-facing jobs at IKEA and Food Lion. Watching people get
              lost, ask questions, and improvise around confusing signage taught me things about users that
              coursework couldn&rsquo;t, and it shows up in how I design.
            </p>
          </div>
          <FactList items={FACTS} label="Quick facts" />
        </div>
      </Section>

      <Section id="resume" title="Resume">
        <div className="grid items-start gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <p className="max-w-prose">
              A one-page summary of my education, projects, and the tools I work with. Download a copy, or preview
              it here first.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <a href={RESUME_PDF} download="Devin_Washington_Resume.pdf">
                  <Download aria-hidden="true" data-icon="inline-start" />
                  Download the PDF
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer">
                  Open in your browser<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
            </div>
            <div className="mt-10">
              <FactList items={SKILLS} label="Skills at a glance" />
            </div>
          </div>
          <ResumePreview />
        </div>
      </Section>

      <Section id="freelance" title="Freelance">
        <div className="max-w-3xl rounded-2xl border-2 bg-card p-6 md:p-10">
          <p>
            I build websites for individuals and small businesses: portfolios, landing pages, sites for a shop or a
            practice. You get something fast, accessible, and easy to keep updated, on your own domain.
          </p>
          <p className="mt-5">To get started, send me a few lines about:</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-6 marker:text-muted-foreground">
            <li>Who the site is for (your name or business)</li>
            <li>What you need it to do</li>
            <li>Your timeline</li>
          </ul>
          <p className="mt-5">I&rsquo;ll reply with questions, a plan, and a quote.</p>
          <Button asChild size="lg" className="mt-7">
            <a href={INQUIRY_MAILTO}>Start a website inquiry</a>
          </Button>
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <p>The fastest way to reach me is email.</p>
        <p className="mt-3">
          <a
            href={`mailto:${EMAIL}`}
            className="font-heading text-[clamp(1.35rem,4.2vw,2.5rem)] break-all text-link underline decoration-2 underline-offset-[6px] hover:decoration-4"
          >
            {EMAIL}
          </a>
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <CopyEmailButton />
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="font-bold text-link underline underline-offset-4 hover:decoration-2">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="font-bold text-link underline underline-offset-4 hover:decoration-2">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </Section>
    </>
  );
}
