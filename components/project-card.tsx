import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectLink } from "@/lib/site";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectObject } from "@/components/project-object";
import { cn } from "@/lib/utils";

function ExternalMark() {
  return (
    <>
      <ArrowUpRight aria-hidden="true" className="size-4" />
      <span className="sr-only"> (opens in a new tab)</span>
    </>
  );
}

function PrimaryLink({ link }: { link: ProjectLink }) {
  return (
    <Button asChild size="lg">
      {link.external ? (
        <a href={link.href} target="_blank" rel="noopener noreferrer">
          {link.label}
          <ExternalMark />
        </a>
      ) : (
        <Link href={link.href}>{link.label}</Link>
      )}
    </Button>
  );
}

function SecondaryLink({ link }: { link: ProjectLink }) {
  return (
    <a
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
      className="inline-flex min-h-11 items-center gap-1 font-bold text-link underline decoration-1 underline-offset-4 hover:decoration-2"
    >
      {link.label}
      {link.external && <ExternalMark />}
    </a>
  );
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const { image } = project;
  return (
    <Card
      className={cn(
        "group gap-0 overflow-hidden py-0 text-[length:inherit] ring-0 transition-colors hover:border-ring/60",
        "border-2",
        featured && "md:grid md:grid-cols-[1.35fr_1fr]"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden border-b-2",
          featured ? "aspect-[16/10] md:aspect-auto md:min-h-full md:border-r-2 md:border-b-0" : "aspect-[16/10]"
        )}
        style={image.panel ? { backgroundColor: image.panel } : undefined}
      >
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className={cn(
            "absolute inset-0 size-full",
            image.fit === "cover" ? "object-cover object-left-top" : "object-contain p-5"
          )}
        />
      </div>

      <div className={cn("relative flex flex-col p-6 pt-9 md:p-8 md:pt-10", featured && "md:pt-8")}>
        <div
          className={cn(
            "absolute -top-8 left-6 grid size-16 place-items-center rounded-full border-2 bg-card md:left-8",
            // Beside the image on wide screens there's no edge to sit on, so it joins the text column.
            featured && "md:static md:mb-5"
          )}
        >
          <ProjectObject name={project.object} className="size-10" />
        </div>
        <h3>{project.title}</h3>
        <p className="mt-1 text-base text-muted-foreground">{project.kind}</p>
        <p className="mt-4">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="secondary" className="h-7 rounded-full px-3 text-sm font-bold">
                {tag}
              </Badge>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 md:mt-auto md:pt-6">
          <PrimaryLink link={project.primary} />
          {project.details && <SecondaryLink link={project.details} />}
          {project.secondary && <SecondaryLink link={project.secondary} />}
        </div>
      </div>
    </Card>
  );
}
