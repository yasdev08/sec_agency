"use client";

import { OPEN_COOKIES_EVENT } from "@/lib/consent";

export default function CookieSettings({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIES_EVENT))}
      className={className}
    >
      Gérer les cookies
    </button>
  );
}
