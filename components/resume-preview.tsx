"use client";

import { Download, Expand } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { RESUME_PDF } from "@/lib/site";

export function ResumePreview() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className="group relative mx-auto block w-full max-w-sm overflow-hidden rounded-xl border-2 bg-white p-3"
          aria-label="Preview the resume"
        >
          <img
            src="/assets/resume-preview.png"
            alt=""
            width={612}
            height={792}
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
          <span className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-2 rounded-lg bg-primary py-2.5 font-bold text-primary-foreground opacity-95 group-hover:opacity-100">
            <Expand aria-hidden="true" className="size-4" />
            Preview
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[94vh] w-auto max-w-[min(94vw,44rem)] overflow-auto p-4 sm:p-6">
        <DialogTitle className="font-heading text-2xl font-normal">Resume</DialogTitle>
        <DialogDescription className="text-base">A one-page summary. The PDF has working links.</DialogDescription>
        <img
          src="/assets/resume-preview.png"
          alt="Devin Washington's one-page resume"
          width={612}
          height={792}
          className="h-auto w-full rounded-md border-2 bg-white"
        />
        <DialogFooter>
          <Button asChild>
            <a href={RESUME_PDF} download="Devin_Washington_Resume.pdf">
              <Download aria-hidden="true" data-icon="inline-start" />
              Download the PDF
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
