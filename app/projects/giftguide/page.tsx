import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { AsideTitle, CaseSection, Facts, NextProject, PageHeader } from "@/components/case-study";
import { Button } from "@/components/ui/button";

const DESCRIPTION =
  "An Android app that turns a short description of someone into a few gift ideas, instead of endless lists. Kotlin and Jetpack Compose, designed and built solo.";

export const metadata: Metadata = {
  title: "Gift Guide: Case Study",
  description: DESCRIPTION,
  alternates: { canonical: "/projects/giftguide/" },
  openGraph: {
    url: "/projects/giftguide/",
    title: "Gift Guide: Case Study | Devin Washington",
    description: DESCRIPTION,
    images: [{ url: "/img/og-giftguide.jpg", width: 1200, height: 630, alt: "Gift Guide case study" }],
  },
};

const STEPS = [
  {
    title: "Describe the person",
    body: "The entry screen asks who the gift is for, the occasion, their interests and personality, and a budget range. The prompts are conversational (\u201cHow would you describe them to a friend?\u201d) with free-text fields rather than dropdowns.",
  },
  {
    title: "Review suggestions",
    body: "The description goes to a small recommendation endpoint and comes back as a list of idea cards. Each card has a title, a line or two explaining why it fits the description, and an optional price note. The layout is a plain vertical list: easy to scan, nothing competing for attention.",
  },
  {
    title: "Save ideas for later",
    body: "Saved ideas go to a local list on the device, filterable by person or occasion, with a \u201cpurchased\u201d state for ideas you\u2019ve used. There\u2019s no account or sync on purpose; the app behaves like a planning notebook.",
  },
];

export default function GiftGuideCaseStudy() {
  return (
    <article>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Work", href: "/#work" }, { label: "Gift Guide" }]}
        title="Gift Guide"
        lede="An Android app for narrowing down gift ideas. Instead of scrolling generic gift-idea lists, you describe the person in a few short prompts and get a small set of suggestions tied to what you said."
      >
        <div className="mt-7">
          <Button asChild size="lg">
            <a href="https://github.com/DevinW2304/GiftGuide" target="_blank" rel="noopener noreferrer">
              Source on GitHub
              <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </div>
        <Facts
          items={[
            { term: "Role", detail: "Solo: design and development" },
            { term: "Timeline", detail: "Independent project, 2025" },
            { term: "Platform", detail: "Android" },
            { term: "Stack", detail: "Kotlin, Jetpack Compose, ViewModel, Room/DataStore" },
          ]}
        />
      </PageHeader>

      <CaseSection
        title="The problem"
        className="pt-10 md:pt-12"
        aside={
          <>
            <AsideTitle>Goals</AsideTitle>
            <ul>
              <li>Let people describe the recipient in their own words, not just filters.</li>
              <li>Tie every suggestion visibly back to that description.</li>
              <li>Support saving and revisiting ideas, not just one-off searches.</li>
              <li>Keep the interface quiet. It&rsquo;s a planning tool, not a store.</li>
            </ul>
          </>
        }
      >
        <p>
          Buying a gift is an open-ended problem. Most people end up bouncing between tabs, searching &ldquo;gift
          ideas for mom,&rdquo; and scrolling lists that were written for nobody in particular.
        </p>
        <p>
          Gift Guide narrows the problem instead: it asks a few questions about the recipient (who they are, the
          occasion, their interests, your budget) and turns the answers into a short list of suggestions that
          reference what you actually said.
        </p>
      </CaseSection>

      <section aria-labelledby="how-it-works" className="mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-20">
        <h2 id="how-it-works" className="mb-8">
          How it works
        </h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="rounded-2xl border-2 bg-card p-6">
              <span className="grid size-10 place-items-center rounded-full bg-primary font-bold text-primary-foreground" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-4">{step.title}</h3>
              <p className="mt-3">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <CaseSection
        title="Design decisions"
        aside={
          <>
            <AsideTitle>Under the hood</AsideTitle>
            <ul>
              <li>Jetpack Compose UI with state hoisted into ViewModels.</li>
              <li>A single source of truth per screen for inputs, loading, and results.</li>
              <li>Room/DataStore for saved ideas, recipients, and metadata.</li>
              <li>One small recommendation endpoint turns descriptions into idea lists.</li>
            </ul>
            <AsideTitle>Why this structure</AsideTitle>
            <ul>
              <li>Screens stay declarative: each one just renders its current state.</li>
              <li>No auth or accounts keeps the app easy to install and try.</li>
            </ul>
          </>
        }
      >
        <p>
          The app is two tabs, <strong>New ideas</strong> and <strong>Saved</strong>, so it&rsquo;s always clear
          where live results and long-term planning live. No drawers, no deep menus.
        </p>
        <p>
          Suggestion cards are laid out like index cards: title, short explanation, consistent spacing. Saving
          something uses a small inline confirmation rather than a modal, so you stay in the list while you work
          through ideas.
        </p>
        <p>
          Empty states do some teaching. Before you&rsquo;ve saved anything, the Saved tab explains what will show
          up there and points you to your first search, instead of sitting blank.
        </p>
      </CaseSection>

      <CaseSection title="What I'd build next">
        <ul>
          <li>
            <strong>Compare shortlists.</strong> Pin a few ideas and see them side by side, with how each connects
            back to the description.
          </li>
          <li>
            <strong>Shareable lists.</strong> A plain link someone can send to family to plan a gift together,
            without accounts.
          </li>
          <li>
            <strong>Adjustable results.</strong> Nudge a set of ideas (more practical, more handmade) without
            re-entering the whole description.
          </li>
        </ul>
      </CaseSection>

      <NextProject href="/projects/wholefoods-case-study/" title="Whole Foods Mobile Experience" />
    </article>
  );
}
