import type { StreamItem } from "@/types/stream";

// A sent prompt settles near the top of the visible viewport, and the reply grows below it without
// the viewport following. The strategies own the scroll; this module holds what they share.

/** Distance from the top of a compact viewport's visible area to a sent prompt. */
export const PROMPT_ANCHOR_TOP_INSET_PX = 16;
/** A prompt that has not reached the timeline by then was queued or failed: follow the end instead. */
export const PROMPT_ANCHOR_PENDING_TIMEOUT_MS = 3000;

/** The newest user message among row groups given in list order, oldest group first. */
export function findLastUserMessageRowId(
  groups: readonly (readonly StreamItem[])[],
): string | null {
  for (let group = groups.length - 1; group >= 0; group -= 1) {
    const rows = groups[group] ?? [];
    for (let index = rows.length - 1; index >= 0; index -= 1) {
      const item = rows[index];
      if (item?.kind === "user_message") return item.id;
    }
  }
  return null;
}
