import type { TimelineProps } from "@ufd/ui/blocks/timeline/Timeline";
import type { ResultOf } from "../graphql";
import type { TimelineQuery } from "./query";

export const normalizeTimeline = (data: ResultOf<typeof TimelineQuery>): TimelineProps => ({
    title: data.timeline?.title ?? undefined,
    entries: (data.timeline?.entriesCollection?.items ?? []).flatMap((entry) =>
        entry?.period && entry.title
            ? [
                  {
                      period: entry.period,
                      title: entry.title,
                      place: entry.place ?? undefined,
                      description: entry.description ?? undefined,
                  },
              ]
            : [],
    ),
});
