import { seedData } from "@/features/demo-store/seed-data";
import type { DemoState } from "@/types/domain";

declare global {
  var __hifzPortalState__: DemoState | undefined;
}

function cloneSeedData(): DemoState {
  return structuredClone(seedData);
}

export function getState() {
  if (!globalThis.__hifzPortalState__) {
    globalThis.__hifzPortalState__ = cloneSeedData();
  }

  return globalThis.__hifzPortalState__;
}
