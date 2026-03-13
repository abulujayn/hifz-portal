import { seedData } from "@/features/demo-store/seed-data";

export function resetDemoState() {
  globalThis.__hifzPortalState__ = structuredClone(seedData);
}
