import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { AsideTitle, CaseSection, Facts, NextProject, PageHeader } from "@/components/case-study";
import { BiqFlow } from "@/components/data-flow";
import { Button } from "@/components/ui/button";

const DESCRIPTION =
  "A personal project by Devin Washington that boils an NBA player's season down to one score. Where the stats come from, how the score works, and how bad numbers stay off the site.";

export const metadata: Metadata = {
  title: "BIQ: How It Works",
  description: DESCRIPTION,
  alternates: { canonical: "/projects/biq/" },
  openGraph: {
    url: "/projects/biq/",
    title: "BIQ: How It Works | Devin Washington",
    description: DESCRIPTION,
    images: [{ url: "/img/biqScreen.jpg", width: 1600, height: 850, alt: "BIQ home page showing the current top-rated player" }],
  },
};

function SourceLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-1 font-bold text-link underline underline-offset-4 hover:decoration-2"
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-4" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function BiqCaseStudy() {
  return (
    <article>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Work", href: "/#work" }, { label: "BIQ" }]}
        title="BIQ"
        lede="A personal project of mine that gives every NBA player one score from 0 to 100, then shows you where that number came from."
      >
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button asChild size="lg">
            <a href="https://biq-mind.vercel.app/" target="_blank" rel="noopener noreferrer">
              Open the live site
              <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
          <SourceLink href="https://github.com/DevinW2304/biq-frontend">Front-end source</SourceLink>
          <SourceLink href="https://github.com/DevinW2304/biq-backend">Back-end source</SourceLink>
        </div>
        <Facts
          items={[
            { term: "Role", detail: "Solo: design, model, front end, and back end" },
            { term: "Front end", detail: "Next.js and TypeScript, on Vercel" },
            { term: "Back end", detail: "Python and FastAPI on Render, with Supabase Postgres" },
            { term: "Data", detail: "pbpstats, Basketball-Reference, NBA.com" },
          ]}
        />
      </PageHeader>

      <section aria-labelledby="how-data-moves" className="mx-auto max-w-6xl px-5 pt-10 md:px-8 md:pt-12">
        <h2 id="how-data-moves" className="mb-6">
          How the data moves
        </h2>
        <BiqFlow />
      </section>

      <CaseSection
        title="How the score works"
        aside={
          <>
            <AsideTitle>What counts most</AsideTitle>
            <ul>
              <li><strong>Engine, 29%:</strong> how much a player scores and sets up everyone else.</li>
              <li><strong>Impact, 24%:</strong> what they add overall, and how the team does with them on the floor.</li>
              <li><strong>Efficiency, 22%:</strong> mostly shooting. Going 2 for 2 doesn&rsquo;t make you the best shooter in the league.</li>
              <li><strong>The rest, about 24%:</strong> rebounding, defense, ball security, availability, and team results.</li>
            </ul>
          </>
        }
      >
        <p>
          Every stat starts as a simple question: how does this player compare with everyone else who plays real
          minutes? That means at least 20 minutes a game over 15 or more games. Early in the season, when nobody
          has played that many, the bar is lower.
        </p>
        <p>
          Those comparisons roll up into a few bigger pieces, like how much of the offense runs through someone
          and how efficiently they score. I weight the pieces, add them up, and that&rsquo;s the score. Every
          player page shows the breakdown, so if you disagree with a number you can see exactly what to argue
          with.
        </p>
      </CaseSection>

      <CaseSection title="Keeping bad numbers out">
        <p>
          A rating is only as good as the stats behind it, and sometimes stats show up wrong or don&rsquo;t show
          up at all. So I built in a few safeguards:
        </p>
        <ul>
          <li>
            <strong>Nothing goes in unchecked.</strong> If a player shows up twice, or made more shots than they
            took, the update stops and the site keeps the last good numbers.
          </li>
          <li>
            <strong>I keep the original data.</strong> When I change how I clean up a stat, I can redo past
            seasons without downloading everything again.
          </li>
          <li>
            <strong>Small samples get a label.</strong> Everyone who has played gets a score, but if it&rsquo;s
            built on only a few games, the site says so.
          </li>
        </ul>
      </CaseSection>

      <NextProject href="/projects/wholefoods-case-study/" title="Whole Foods Mobile Experience" />
    </article>
  );
}
