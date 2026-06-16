"use client";

import { Toaster } from "sileo";

export function AppToaster() {
  return (
    <Toaster
      position="top-center"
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
