"use client";

import { Toaster } from "sileo";

export function AppToaster() {
  return (
    <Toaster
      position="top-right"
      offset={{ right: 16, top: 80, bottom: 96 }}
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
