import { getState } from "@/features/demo-store/store";
import { createId } from "@/lib/utils";
import type { DeliveryChannel, DeliverySourceType } from "@/types/domain";

export function logDelivery(args: {
  recipientUserId: string;
  sourceType: DeliverySourceType;
  sourceId: string;
  channel?: DeliveryChannel;
}) {
  getState().deliveries.unshift({
    id: createId("delivery"),
    recipientUserId: args.recipientUserId,
    sourceType: args.sourceType,
    sourceId: args.sourceId,
    channel: args.channel ?? "email",
    status: "sent",
    createdAt: new Date().toISOString(),
    sentAt: new Date().toISOString(),
  });
}
