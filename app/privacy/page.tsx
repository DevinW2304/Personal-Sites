import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/case-study";
import { EMAIL } from "@/lib/site";

const DESCRIPTION =
  "What devinwashington.xyz stores and shares: no analytics or cookies, settings kept in your browser, and the outside services the site relies on.";

export const metadata: Metadata = {
  title: "Privacy",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy/" },
  openGraph: {
    url: "/privacy/",
    title: "Privacy | Devin Washington",
    description: DESCRIPTION,
    images: [{ url: "/img/og-image.jpg", width: 1200, height: 630, alt: "Devin Washington, Software Developer, Data Analyst, UX" }],
  },
};

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="pt-12">
      <h2 className="mb-4 text-3xl">{title}</h2>
      <div className="prose-links space-y-4">{children}</div>
    </section>
  );
}

export default function Privacy() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy" }]}
        title="Privacy"
        lede="Short version: this site doesn't track you or set cookies, and I don't collect information about you. Here are the details."
      >
        <p className="mt-4 text-muted-foreground">Last updated December 21, 2026</p>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-prose">
          <Block title="Analytics and cookies">
            <p>There&rsquo;s no analytics, advertising, or tracking code on this site, and it doesn&rsquo;t set cookies.</p>
          </Block>

          <Block title="Settings saved in your browser">
            <p>
              Two kinds of preferences are saved in your browser&rsquo;s local storage so they carry from page to
              page: the light or dark theme (if you pick one; otherwise the site follows your device), and anything
              you change in the <Link href="/accessibility/">Accessibility Lab</Link> (color-vision simulation, blur,
              text size, contrast, motion, and reading settings). They stay on your device and are never sent
              anywhere. To remove them, use &ldquo;Reset everything&rdquo; in the lab or clear this site&rsquo;s data
              in your browser.
            </p>
          </Block>

          <Block title="Services this site relies on">
            <ul className="list-disc space-y-3 pl-6">
              <li>
                <strong>Hosting.</strong> The site is hosted on GitHub Pages. Like most web hosts, GitHub may log
                technical details such as your IP address to keep the service running and secure.
              </li>
              <li>
                <strong>Fonts.</strong> The typefaces are served from this site, so your browser doesn&rsquo;t
                contact any font service.
              </li>
              <li>
                <strong>Embedded demo.</strong> The Whole Foods case study can show a live prototype hosted on
                Vercel. It loads only when you click &ldquo;Load the interactive demo&rdquo; or open it in a new tab.
                It&rsquo;s a separate site with its own demo login, and it uses Microsoft Clarity analytics, which
                sets cookies.
              </li>
            </ul>
          </Block>

          <Block title="Email">
            <p>If you email me, I use your message only to reply. I don&rsquo;t sell or share your information.</p>
          </Block>

          <Block title="Links to other sites">
            <p>
              Project links go to GitHub, LinkedIn, and live demos hosted elsewhere. Those sites have their own
              privacy policies.
            </p>
          </Block>

          <Block title="Questions">
            <p>
              Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
            </p>
          </Block>
        </div>
      </div>
    </>
  );
}
