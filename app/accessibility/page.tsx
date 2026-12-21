import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/case-study";
import { A11yLabForm } from "@/components/a11y-lab-form";

const DESCRIPTION =
  "Try color-vision simulations and inclusive modes: contrast, text size, motion, and dyslexia-friendly text. Settings persist across the site.";

export const metadata: Metadata = {
  title: "Accessibility Lab",
  description: DESCRIPTION,
  alternates: { canonical: "/accessibility/" },
  openGraph: {
    url: "/accessibility/",
    title: "Accessibility Lab | Devin Washington",
    description: DESCRIPTION,
    images: [{ url: "/img/og-accessibility.jpg", width: 1200, height: 630, alt: "The Accessibility Lab on devinwashington.xyz" }],
  },
};

export default function AccessibilityLab() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Accessibility Lab" }]}
        title="Accessibility Lab"
        lede="Adjust how this site looks and behaves, or try simulations of how it reads with different kinds of color vision. Whatever you set here stays on for every page."
      />
      <div className="mx-auto max-w-6xl px-5 pt-6 md:px-8">
        <A11yLabForm />
      </div>
      <section aria-labelledby="why" className="mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-20">
        <h2 id="why" className="mb-6">
          Why this exists
        </h2>
        <div className="max-w-prose space-y-5">
          <p>
            Accessibility settings are usually buried, and simulations usually live in separate developer tools.
            Putting both on one page makes it easy to check how the site holds up. Since the preferences persist,
            it doubles as a real settings page, not just a demo.
          </p>
          <p>
            Your choices are saved in this browser only. See the{" "}
            <Link href="/privacy/" className="text-link underline underline-offset-4 hover:decoration-2">
              privacy page
            </Link>{" "}
            for details.
          </p>
        </div>
      </section>
    </>
  );
}
