"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { EMAIL } from "@/lib/site";

export function CopyEmailButton() {
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast.success("Email address copied");
    } catch {
      toast.error("Couldn't copy. Select the address and copy it instead.");
    }
  }

  return (
    <Button variant="outline" onClick={copy}>
      <Copy aria-hidden="true" data-icon="inline-start" />
      Copy email address
    </Button>
  );
}
