import assert from "node:assert/strict";
import test from "node:test";
import { logDelivery } from "@/features/delivery/service";
import { getState } from "@/features/demo-store/store";
import { resetDemoState } from "@/test/helpers";

test.beforeEach(() => {
  resetDemoState();
});

test("logDelivery appends a sent delivery record with a default email channel", () => {
  const initialCount = getState().deliveries.length;

  logDelivery({
    recipientUserId: "parent-khadijah",
    sourceType: "message",
    sourceId: "message-123",
  });

  const [latestDelivery] = getState().deliveries;
  assert.equal(getState().deliveries.length, initialCount + 1);
  assert.match(latestDelivery.id, /^delivery-/);
  assert.equal(latestDelivery.recipientUserId, "parent-khadijah");
  assert.equal(latestDelivery.channel, "email");
  assert.equal(latestDelivery.status, "sent");
  assert.ok(latestDelivery.createdAt);
  assert.ok(latestDelivery.sentAt);
});

test("logDelivery preserves an explicitly requested channel", () => {
  logDelivery({
    recipientUserId: "parent-yusuf",
    sourceType: "attendance",
    sourceId: "performance-999",
    channel: "messaging",
  });

  assert.equal(getState().deliveries[0]?.channel, "messaging");
  assert.equal(getState().deliveries[0]?.sourceType, "attendance");
});
