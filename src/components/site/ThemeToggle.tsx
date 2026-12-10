import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem("westlund-theme");
    } catch {
      // The switch still works when browser storage is unavailable.
    }
    if (saved === "light" || saved === "dark") {
      document.documentElement.dataset["theme"] = saved;
      setDark(saved === "dark");
    } else {
      setDark(media.matches);
    }
    const followDevice = () => {
      if (!document.documentElement.dataset["theme"]) setDark(media.matches);
    };
    media.addEventListener("change", followDevice);
    return () => media.removeEventListener("change", followDevice);
  }, []);

  const label = dark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="size-11 shrink-0 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ring"
      aria-label={label}
      title={label}
      onClick={() => {
        const next = dark ? "light" : "dark";
        document.documentElement.dataset["theme"] = next;
        setDark(next === "dark");
        try {
          window.localStorage.setItem("westlund-theme", next);
        } catch {
          // Keep the selected appearance for this visit without storage.
        }
      }}
    >
      {dark ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </Button>
  );
}