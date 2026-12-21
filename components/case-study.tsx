import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { buildEdge } from "@/lib/ridges";
import { cn } from "@/lib/utils";

const HEADER_EDGE = buildEdge(11, 1440, 120);

/** Page top for case studies and inner pages: breadcrumb, title, lede, on a small slice of sky. */
export function PageHeader({
  crumbs,
  title,
  lede,
  children,
}: {
  crumbs: { label: string; href?: string }[];
  title: string;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="sky relative -mt-16 pt-16">
      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-6 pt-8 md:px-8 md:pt-14">
        <Breadcrumb>
          <BreadcrumbList className="text-base text-foreground">
            {crumbs.map((c, i) => (
              <Fragment key={c.label}>
                <BreadcrumbItem>
                  {c.href ? (
                    <BreadcrumbLink asChild className="underline underline-offset-4 hover:decoration-2">
                      <Link href={c.href}>{c.label}</Link>
                    </BreadcrumbLink>
                  ) : (
                    <BreadcrumbPage className="text-foreground">{c.label}</BreadcrumbPage>
                  )}
                </BreadcrumbItem>
                {i < crumbs.length - 1 && <BreadcrumbSeparator />}
              </Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="mt-5 max-w-4xl">{title}</h1>
        {lede && <p className="mt-5 max-w-3xl text-xl leading-relaxed md:text-2xl">{lede}</p>}
        {children}
      </div>
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="-mb-px block h-14 w-full md:h-20" aria-hidden="true">
        <path d={HEADER_EDGE} style={{ fill: "var(--background)" }} />
      </svg>
    </div>
  );
}

export function Facts({ items }: { items: { term: string; detail: string }[] }) {
  return (
    <dl className="mt-8 grid gap-x-8 gap-y-5 rounded-2xl border-2 bg-card p-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((f) => (
        <div key={f.term}>
          <dt className="font-bold">{f.term}</dt>
          <dd className="mt-1 text-muted-foreground">{f.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function CaseSection({
  title,
  children,
  aside,
  className,
}: {
  title: string;
  children: ReactNode;
  aside?: ReactNode;
  className?: string;
}) {
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return (
    <section aria-labelledby={id} className={cn("mx-auto max-w-6xl px-5 pt-16 md:px-8 md:pt-20", className)}>
      <h2 id={id} className="mb-6">
        {title}
      </h2>
      {aside ? (
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12">
          <div className="prose-lists prose-links max-w-prose space-y-5">{children}</div>
          <aside className="prose-lists h-fit space-y-4 rounded-2xl border-2 bg-card p-6">{aside}</aside>
        </div>
      ) : (
        <div className="prose-lists prose-links max-w-prose space-y-5">{children}</div>
      )}
    </section>
  );
}

export function AsideTitle({ children }: { children: ReactNode }) {
  return <h3 className="text-xl">{children}</h3>;
}

export function NextProject({ href, title }: { href: string; title: string }) {
  return (
    <nav aria-label="More work" className="mx-auto mt-20 max-w-6xl px-5 md:px-8">
      <div className="flex flex-col gap-6 border-t-2 pt-10 sm:flex-row sm:items-end sm:justify-between">
        <Link href={href} className="group block">
          <span className="block font-bold text-muted-foreground">Next project</span>
          <span className="mt-1 block font-heading text-3xl text-link underline decoration-2 underline-offset-[6px] group-hover:decoration-4 md:text-4xl">
            {title}
          </span>
        </Link>
        <Link href="/#work" className="font-bold text-link underline underline-offset-4 hover:decoration-2">
          Back to all work
        </Link>
      </div>
    </nav>
  );
}
