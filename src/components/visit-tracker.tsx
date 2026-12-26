"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Sends an anonymous analytics event (never blocks the page; failures are ignored). */
export function track(type: "visit" | "paywall_open", path?: string) {
  try {
    void fetch("/api/track", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ type, path: path ?? location.pathname }),
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    /* ignore */
  }
}

/** One "visit" per page and browser tab session, for the conversion funnel. */
export function VisitTracker() {
  const path = usePathname();
  useEffect(() => {
    const key = `mb_v:${path}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      /* private mode: still count */
    }
    track("visit", path);
  }, [path]);
  return null;
}
