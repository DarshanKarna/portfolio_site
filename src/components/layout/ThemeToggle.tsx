"use client";

import { useSyncExternalStore } from "react";
import { MoonStar, SunMedium } from "lucide-react";
import { cn } from "@/lib/utils";

type ThemeMode = "dark" | "light";

const STORAGE_KEY = "darshan-theme";
const THEME_EVENT = "darshan-theme-change";

function applyTheme(theme: ThemeMode) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  window.localStorage.setItem(STORAGE_KEY, theme);
  window.dispatchEvent(new CustomEvent(THEME_EVENT));
}

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
}

function getThemeSnapshot(): ThemeMode {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, () => "dark");
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={() => applyTheme(isLight ? "dark" : "light")}
      className={cn(
        "relative h-12 w-[92px] rounded-full border p-1.5 backdrop-blur-xl transition-all duration-300",
        isLight
          ? "border-black/8 bg-[#d9d6d6] shadow-[0_16px_36px_-24px_rgba(124,110,84,0.45)]"
          : "border-white/8 bg-[#3a3a3a] shadow-[0_16px_36px_-24px_rgba(0,0,0,0.65)]"
      )}
      aria-label={`Switch to ${isLight ? "dark" : "light"} theme`}
      aria-pressed={isLight}
    >
      <span
        className={cn(
          "absolute left-1.5 top-1.5 h-9 w-9 rounded-full bg-white shadow-[0_10px_24px_-14px_rgba(0,0,0,0.45)] transition-transform duration-300",
          isLight ? "translate-x-[44px]" : "translate-x-0"
        )}
      >
        {isLight ? (
          <SunMedium className="absolute left-1/2 top-1/2 h-4.5 w-4.5 -translate-x-1/2 -translate-y-1/2 text-[#f59e0b]" />
        ) : (
          <MoonStar className="absolute left-1/2 top-1/2 h-4.5 w-4.5 -translate-x-1/2 -translate-y-1/2 text-[#4b5563]" />
        )}
      </span>
    </button>
  );
}
