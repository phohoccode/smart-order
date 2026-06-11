"use client";

import { useEffect } from "react";

export function AdminMainScrollGuard() {
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const previousBodyOverflowY = document.body.style.overflowY;
    const previousHtmlOverflowY = document.documentElement.style.overflowY;

    function applyScrollMode() {
      if (mediaQuery.matches) {
        document.body.style.overflowY = "hidden";
        document.documentElement.style.overflowY = "hidden";
        return;
      }

      document.body.style.overflowY = previousBodyOverflowY;
      document.documentElement.style.overflowY = previousHtmlOverflowY;
    }

    applyScrollMode();
    mediaQuery.addEventListener("change", applyScrollMode);

    return () => {
      mediaQuery.removeEventListener("change", applyScrollMode);
      document.body.style.overflowY = previousBodyOverflowY;
      document.documentElement.style.overflowY = previousHtmlOverflowY;
    };
  }, []);

  return null;
}
