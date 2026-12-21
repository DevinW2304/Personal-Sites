import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/case-study";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn't exist on devinwashington.xyz.",
  robots: { index: false },
};

const PLACES = [
  { href: "/", label: "Home" },
  { href: "/#work", label: "Selected work" },
  { href: "/#resume", label: "Resume" },
  { href: "/#contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <PageHeader
      crumbs={[{ label: "Home", href: "/" }, { label: "Page not found" }]}
      title="That page doesn't exist."
      lede="The link may be old, or the address may have a typo. Here's where you can go instead."
    >
      <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3" aria-label="Places to go">
        {PLACES.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="text-lg font-bold text-link underline underline-offset-4 hover:decoration-2">
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
    </PageHeader>
  );
}
