"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { getTheme, subscribeTheme, type Theme } from "@/lib/prefs";
import { revealTheme } from "@/lib/theme-reveal";

export function useTheme(): Theme | null {
  // null on the server and during hydration; the real value right after.
  return useSyncExternalStore(subscribeTheme, getTheme, () => null);
}

export function ThemeToggle() {
  const theme = useTheme();
  const label = theme === "dark" ? "Switch to the light theme" : "Switch to the dark theme";

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon" onClick={(e) => revealTheme(e.currentTarget)} aria-label={label}>
          {/* Icons follow the data-theme attribute in CSS, so the right one
              shows on first paint, before React knows the theme. */}
          <Moon aria-hidden="true" className="dark:hidden" />
          <Sun aria-hidden="true" className="hidden dark:block" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
