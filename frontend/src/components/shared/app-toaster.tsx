"use client";

import { Toaster } from "sileo";

export function AppToaster() {
  return (
    <Toaster
      position="top-right"
      offset={{
        top: "calc(env(safe-area-inset-top, 0px) + 5rem)",
        right: "1rem",
      }}
      options={{
        duration: 5000,
        roundness: 16,
        autopilot: {
          expand: 900,
          collapse: 1800,
        },
      }}
      theme="light"
    />
  );
}
