"use client";

import { useEffect } from "react";
import { startStory } from "./engine";

/** Runs the scroll story for the three sections rendered by <Story>. Renders nothing. */
export function StoryEngine() {
  useEffect(() => startStory(), []);
  return null;
}
