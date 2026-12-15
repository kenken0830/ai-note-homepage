"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

export function ReferralClickTracker() {
  useEffect(() => {
    function record(event: MouseEvent) {
      if (event.defaultPrevented || (event.type === "click" ? event.button !== 0 : event.button !== 1)) return;
      if (!(event.target instanceof Element)) return;
      if (event.target.closest("a[data-elevenlabs-referral]")) {
        track("cta_click", { purpose: "elevenlabs_referral", placement: "elevenlabs_review" });
      }
    }
    document.addEventListener("click", record);
    document.addEventListener("auxclick", record);
    return () => {
      document.removeEventListener("click", record);
      document.removeEventListener("auxclick", record);
    };
  }, []);

  return null;
}
