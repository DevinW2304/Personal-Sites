import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { AsideTitle, CaseSection, Facts, NextProject, PageHeader } from "@/components/case-study";
import { WholeFoodsFlow } from "@/components/data-flow";
import { DemoEmbed } from "@/components/demo-embed";
import { ScreenshotCarousel, type Shot } from "@/components/screenshot-carousel";
import { Button } from "@/components/ui/button";

const DESCRIPTION =
  "How a six-person team built a mobile grocery flow with a JSON data layer and Supabase orders over three sprints, and what Devin owned as team lead.";

export const metadata: Metadata = {
  title: "Whole Foods Mobile Experience: Case Study",
  description: DESCRIPTION,
  alternates: { canonical: "/projects/wholefoods-case-study/" },
  openGraph: {
    url: "/projects/wholefoods-case-study/",
    title: "Whole Foods Mobile Experience: Case Study | Devin Washington",
    description: DESCRIPTION,
    images: [{ url: "/img/og-wholefoods.jpg", width: 1200, height: 630, alt: "Whole Foods Mobile Experience case study" }],
  },
};

const DEMO = "https://itis-4390.vercel.app/screens/onboarding.html";

const SHOTS: Shot[] = [
  {
    webp: "/img/demoScreen2.webp",
    fallback: "/img/demoScreen2.PNG",
    alt: "Home and shop layout with category chips and featured items",
    caption:
      "Home and shop layout with featured items, recommendations based on user preferences, and quick access to cart and profile.",
    width: 966,
    height: 1748,
  },
  {
    webp: "/img/demoNutritionScreen.webp",
    fallback: "/img/demoNutritionScreen.PNG",
    alt: "Product detail screen with pricing and nutrition",
    caption: "Product detail screen showing price, unit, dietary tags, and basic nutrition information.",
    width: 927,
    height: 1707,
  },
  {
    webp: "/img/demoPreferencesScreen.webp",
    fallback: "/img/demoPreferencesScreen.PNG",
    alt: "Preferences screen: display name, default store, and selectable chips for favorite categories and dietary needs",
    caption: "Users can edit their preferences to get items relevant to them.",
    width: 981,
    height: 1742,
  },
];

const CODE = `// Load catalog data on app start
await DataAPI.loadEverything();

// Category view
const produceItems = DataAPI.getProductsByCategory(1);

// Search view
const searchResults = DataAPI.searchProducts('coffee');

// Pricing helper
const firstResult = searchResults[0];
const effectivePrice = DataAPI.getEffectivePrice(firstResult);

// Supabase-backed order fetch (conceptual)
const { data: orders } = await supabase
  .from('orders')
  .select('*')
  .eq('user_id', user.id)
  .order('created_at', { ascending: false });`;

export default function WholeFoodsCaseStudy() {
  return (
    <article>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Work", href: "/#work" }, { label: "Whole Foods Mobile Experience" }]}
        title="Whole Foods Mobile Experience"
        lede="A mobile-first grocery shopping flow modeled after Whole Foods, built with a six-person team: onboarding, browsing, cart, and a Supabase-backed order history on top of a JSON-driven data layer."
      >
        <div className="mt-7">
          <Button asChild size="lg">
            <a href="https://itis-4390.vercel.app/" target="_blank" rel="noreferrer">
              Open the live prototype
              <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Button>
        </div>
        <Facts
          items={[
            { term: "Role", detail: "Team lead: data layer, front-end structure, integration" },
            { term: "Team", detail: "Six people" },
            { term: "Duration", detail: "11 weeks of research and prototyping, then a 3-week build across three sprints" },
            { term: "Stack", detail: "HTML, CSS, vanilla JavaScript, JSON data layer, Supabase (Auth + Postgres), Figma" },
          ]}
        />
      </PageHeader>

      <section aria-labelledby="live-prototype" className="mx-auto max-w-6xl px-5 pt-10 md:px-8">
        <h2 id="live-prototype" className="mb-6">
          Live prototype
        </h2>
        <p className="max-w-prose">
          The project is a small mobile web app that runs entirely in the browser. The core browsing and product
          views are powered by a JSON-based DataAPI, and Supabase handles login, order placement, and the order
          history in each user&rsquo;s profile.
        </p>
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[auto_1fr] lg:gap-16">
          <DemoEmbed src={DEMO} title="Whole Foods mobile prototype (interactive demo)" poster="/img/demoScreenPortfolio.PNG" />
          <aside className="h-fit max-w-md rounded-2xl border-2 bg-card p-6">
            <AsideTitle>Demo login</AsideTitle>
            <p className="mt-3">Use this test account to walk through the full flow:</p>
            <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1">
              <dt className="font-bold">Email</dt>
              <dd>demo@example.com</dd>
              <dt className="font-bold">Password</dt>
              <dd>password123</dd>
            </dl>
            <p className="mt-4">
              The account is wired into Supabase, so login, preferences, placing orders, and order history all work
              end to end.
            </p>
          </aside>
        </div>
      </section>

      <CaseSection
        title="What we built"
        aside={
          <>
            <AsideTitle>Tech and tools</AsideTitle>
            <ul>
              <li><strong>Front end:</strong> semantic HTML, custom CSS, Tailwind-inspired utility patterns.</li>
              <li><strong>Data:</strong> JSON for products, categories, stores, inventory, promotions, and users.</li>
              <li><strong>Abstraction:</strong> a shared <code>DataAPI</code> module for loading and querying JSON.</li>
              <li><strong>Back end:</strong> Supabase (Auth + Postgres) for user accounts and order storage.</li>
              <li><strong>Design:</strong> Figma for flows, component exploration, and visual system decisions.</li>
            </ul>
          </>
        }
      >
        <p>
          I was the team lead, but everything here was a group effort. Over three sprints we went from rough flows
          and disconnected screens to an app you could hand someone on a phone. My own work centered on the data
          layer, front-end structure, and making sure the pieces the team built fit together.
        </p>
        <p><strong>What we shipped together:</strong></p>
        <ul>
          <li>Onboarding, login, and sign-up flow inside a shared mobile shell.</li>
          <li>Shop and category browsing powered by a JSON catalog through a reusable DataAPI.</li>
          <li>Product detail pages with price, unit, tags, dietary info, and nutrition pulled from JSON.</li>
          <li>Cart screen with editable quantities, line-item totals, and a simple summary panel.</li>
          <li>A preferences page and profile area tied to authenticated users, including order history tiles that pull in real orders from Supabase.</li>
          <li>Order placement and tracking flow: orders saved under each user&rsquo;s ID and surfaced in a horizontally scrollable history carousel.</li>
          <li>Shared CSS improvements in Sprint 3 (fixing clipping, smoothing scrolling, and tightening the color system so the app felt consistent across screens).</li>
        </ul>
      </CaseSection>

      <section aria-labelledby="how-data-moves" className="mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-20">
        <h2 id="how-data-moves" className="mb-6">
          How the data moves
        </h2>
        <WholeFoodsFlow />
      </section>

      <CaseSection
        title="How it went"
        aside={
          <>
            <AsideTitle>What we learned</AsideTitle>
            <ul>
              <li>Working in sprints kept the project manageable and gave us clear goals for each week instead of trying to build everything at once.</li>
              <li>A structured data layer (DataAPI + Supabase models) made it much easier for different team members to build screens without stepping on each other&rsquo;s toes.</li>
              <li>Even small usability check-ins with friends and classmates were enough to catch confusing labels, missing summaries, or broken navigation paths early.</li>
            </ul>
            <AsideTitle>Challenges</AsideTitle>
            <ul>
              <li>Balancing realistic order flows with the time and stack constraints of a class project.</li>
              <li>Debugging cross-page issues where one small change broke another part of the journey.</li>
              <li>Connecting a mobile-style UI to a shared Supabase backend and reasoning through user IDs, orders, and history.</li>
            </ul>
          </>
        }
      >
        <h3>From rough prototype to connected product</h3>
        <p>
          At the start, the app was a collection of static pages and a small JSON catalog. That rough stage helped
          us settle the user flow without getting hung up on implementation: how someone moves from onboarding into
          browsing, picking items, and checking out.
        </p>
        <p>
          As we moved into later sprints, we introduced a mock DataAPI to keep all of our product, category, and
          store data in one place. From there, the focus shifted to wiring everything together: reusing the same
          data methods across screens, layering in a Supabase-backed order model, and cleaning up transitions so the
          experience felt like one app instead of a bunch of separate pages.
        </p>
        <h3>Sprint by sprint</h3>
        <ol>
          <li>
            <strong>Sprint 1, core flows and IA:</strong> as a team, we defined the core journey (onboarding, browse,
            product, cart, review), mapped out entities like products, users, and orders, and built our first round
            of static HTML/CSS screens so everyone could see the experience end to end.
          </li>
          <li>
            <strong>Sprint 2, DataAPI and prototype integration:</strong> we pulled our JSON data into a shared
            DataAPI and hooked it up to the shop, category, search, and product screens. This was the moment the app
            started to feel connected instead of like six different prototypes. We also ran quick hallway tests to
            surface navigation issues and missing content.
          </li>
          <li>
            <strong>Sprint 3, Supabase, orders, and polish:</strong> in the final sprint, we focused on making it
            real: wiring Supabase into login and orders, saving orders by user ID, surfacing them in the profile as
            history and tracking, and fixing bugs, layout glitches, and scrolling behavior together so the app was
            stable enough to demo live.
          </li>
        </ol>
      </CaseSection>

      <CaseSection title="Key flows">
        <ul>
          <li><strong>Onboarding and access:</strong> clear entry into login, sign-up, or continue as guest.</li>
          <li><strong>Browse and search:</strong> category chips and search UI that both hit the same JSON product data.</li>
          <li><strong>Product detail:</strong> rich cards with price, unit, tags, dietary flags, and nutrition information.</li>
          <li><strong>Cart and review:</strong> editable cart with quantities, line-item prices, and a simple order summary.</li>
          <li><strong>Profile and preferences:</strong> user profile tied to Supabase auth, with a preferences screen.</li>
          <li><strong>Order history and tracking:</strong> orders stored per user and presented as a scrollable history, with basic tracking states to show progress after checkout.</li>
        </ul>
      </CaseSection>

      <section aria-labelledby="visuals-and-code" className="mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-20">
        <h2 id="visuals-and-code" className="mb-8">
          Visuals and code
        </h2>
        <div className="grid items-start gap-12 lg:grid-cols-[22rem_1fr] lg:gap-16">
          <ScreenshotCarousel shots={SHOTS} label="App screenshots" />
          <div className="min-w-0 max-w-prose space-y-5">
            <p>
              The final UI is close to what we planned in Figma, but it evolved in Sprint 3 after we saw things
              running on an actual phone. We adjusted spacing, fixed clipping and scroll issues, and kept the palette
              calm and neutral so all of the details (prices, units, tags, status) stayed easy to scan on a small
              screen.
            </p>
            <p><strong>Representative code snippet (DataAPI + orders):</strong></p>
            <pre className="overflow-x-auto rounded-xl border-2 bg-card p-5 text-[0.95rem] leading-relaxed" tabIndex={0} aria-label="Code sample">
              <code>{CODE}</code>
            </pre>
            <p>
              This setup is pretty close to how a production app might run: JSON and the DataAPI keep the catalog
              simple and fast, while Supabase takes care of anything that needs to be tied to a specific person or
              change over time, like accounts, orders, and preferences.
            </p>
          </div>
        </div>
      </section>

      <CaseSection title="Implementation details">
        <p>
          Under the hood, the experience is backed by a set of JSON files for the product catalog and a Supabase
          backend for user-specific data. The DataAPI wrapper handles loading the static content and exposes helpers
          so each screen can stay focused on layout and interaction, while Supabase stores persistent state like
          accounts and orders:
        </p>
        <ul>
          <li><strong>products.json:</strong> base catalog with categories, prices, tags, and nutrition.</li>
          <li><strong>categories.json:</strong> maps category IDs used across shop, search, and product pages.</li>
          <li><strong>stores.json:</strong> store IDs, names, and basic location data.</li>
          <li><strong>inventory.json:</strong> stock levels per store and product ID.</li>
          <li><strong>delivery_slots.json:</strong> mock pickup and delivery time windows.</li>
          <li><strong>promotions.json:</strong> discounts and featured banners.</li>
          <li><strong>users.json:</strong> seed data used for the front-end prototype.</li>
          <li><strong>Supabase tables:</strong> real users, orders, and order line items linked by user ID.</li>
        </ul>
        <p>
          By the end of Sprint 3, all of these pieces were working together: a shared DataAPI for the catalog, a
          Supabase-backed order system for more realistic flows, and a mobile-first UI that our team felt confident
          demoing.
        </p>
      </CaseSection>

      <NextProject href="/projects/giftguide/" title="Gift Guide" />
    </article>
  );
}
