"use client";

import { useEffect, useId, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { A11Y_DEFAULTS, loadA11y, saveA11y, type A11ySettings, type Cvd } from "@/lib/prefs";

const CVD_OPTIONS: { value: Cvd; label: string }[] = [
  { value: "none", label: "None" },
  { value: "protanopia", label: "Protanopia (reduced red)" },
  { value: "deuteranopia", label: "Deuteranopia (reduced green)" },
  { value: "tritanopia", label: "Tritanopia (reduced blue)" },
];

type Toggle = { key: Exclude<keyof A11ySettings, "cvd">; label: string; hint: string };

const GROUPS: { legend: string; toggles: Toggle[] }[] = [
  {
    legend: "Low vision",
    toggles: [
      { key: "blur", label: "Slight blur", hint: "A simulation of mild blurred vision." },
      { key: "largerText", label: "Larger text", hint: "Raises every text size on the site by about a fifth." },
    ],
  },
  {
    legend: "Contrast and motion",
    toggles: [
      { key: "highContrast", label: "High contrast", hint: "Pure black and white, with stronger borders and links." },
      { key: "reducedMotion", label: "Reduce motion", hint: "Stops animations, transitions, and the moving mountains." },
    ],
  },
  {
    legend: "Reading",
    toggles: [
      {
        key: "dyslexiaFont",
        label: "Dyslexia-friendly text",
        hint: "Sans-serif everywhere, no italics, and wider spacing between letters, words, and lines.",
      },
    ],
  },
];

function Fieldset({ legend, children, note }: { legend: string; children: React.ReactNode; note?: string }) {
  return (
    <fieldset className="rounded-xl border-2 bg-card p-5 md:p-6">
      <legend className="px-2 font-heading text-xl">{legend}</legend>
      {note && <p className="mb-4 text-base text-muted-foreground">{note}</p>}
      {children}
    </fieldset>
  );
}

export function A11yLabForm() {
  const [settings, setSettings] = useState<A11ySettings>(A11Y_DEFAULTS);
  const [status, setStatus] = useState("");
  const statusTimer = useRef<number | null>(null);
  const id = useId();

  // Saved settings only exist in the browser.
  useEffect(() => {
    setSettings(loadA11y());
  }, []);

  function update(next: A11ySettings, message = "Settings saved.") {
    setSettings(next);
    saveA11y(next);
    setStatus(message);
    if (statusTimer.current) window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(() => setStatus(""), 1500);
  }

  function reset() {
    update({ ...A11Y_DEFAULTS }, "All settings reset.");
    toast.success("Accessibility settings reset");
  }

  return (
    <form className="grid gap-5 md:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
      <Fieldset legend="Color vision simulation" note="Approximate filters: useful for a feel, not a diagnosis.">
        <RadioGroup
          value={settings.cvd}
          onValueChange={(v) => update({ ...settings, cvd: v as Cvd })}
          className="gap-3"
        >
          {CVD_OPTIONS.map((o) => (
            <div key={o.value} className="flex min-h-11 items-center gap-3">
              <RadioGroupItem value={o.value} id={`${id}-cvd-${o.value}`} className="size-5" />
              <Label htmlFor={`${id}-cvd-${o.value}`} className="text-base font-normal">
                {o.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </Fieldset>

      {GROUPS.map((group) => (
        <Fieldset key={group.legend} legend={group.legend}>
          <div className="grid gap-5">
            {group.toggles.map((t) => (
              <div key={t.key} className="flex items-start justify-between gap-4">
                <div>
                  <Label htmlFor={`${id}-${t.key}`} className="text-base font-bold">
                    {t.label}
                  </Label>
                  <p id={`${id}-${t.key}-hint`} className="mt-1 text-base text-muted-foreground">
                    {t.hint}
                  </p>
                </div>
                <Switch
                  id={`${id}-${t.key}`}
                  aria-describedby={`${id}-${t.key}-hint`}
                  checked={settings[t.key]}
                  onCheckedChange={(checked) => update({ ...settings, [t.key]: checked })}
                  className="mt-0.5"
                />
              </div>
            ))}
          </div>
        </Fieldset>
      ))}

      <div className="flex items-center gap-4 md:col-span-2">
        <Button type="button" variant="outline" onClick={reset}>
          Reset everything
        </Button>
        <p className="sr-only" role="status" aria-live="polite">
          {status}
        </p>
      </div>
    </form>
  );
}
