import type { PropsWithChildren } from "react";

export function BdiText({ children }: PropsWithChildren) {
  return <bdi>{children}</bdi>;
}
