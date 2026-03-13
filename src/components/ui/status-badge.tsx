import { Badge } from "@chakra-ui/react";
import type { AttendanceStatus, ReadingRating } from "@/types/domain";

export function AttendanceBadge({ status }: { status: AttendanceStatus }) {
  const colorPalette =
    status === "present"
      ? "green"
      : status === "late"
        ? "orange"
        : status === "excused"
          ? "blue"
          : "red";

  return <Badge colorPalette={colorPalette}>{status}</Badge>;
}

export function RatingBadge({ rating }: { rating?: ReadingRating }) {
  if (!rating) {
    return <Badge colorPalette="gray">No rating</Badge>;
  }

  const colorPalette =
    rating === "excellent"
      ? "green"
      : rating === "good"
        ? "teal"
        : rating === "average"
          ? "yellow"
          : "red";

  return <Badge colorPalette={colorPalette}>{rating}</Badge>;
}
