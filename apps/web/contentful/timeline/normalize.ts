import type { TimelineProps } from "@ufd/ui/blocks/timeline/Timeline";
import type { ResultOf } from "../graphql";
import type { TimelineQuery } from "./query";
import { markdownBlocks, markdownHeading, markdownMeta } from "../shared/markdown";

export const normalizeTimeline = (data: ResultOf<typeof TimelineQuery>): TimelineProps | null => {
    const timeline = data.timeline;

    if (!timeline) {
        return null;
    }

    return {
        title: timeline.title ?? undefined,
        entries: (timeline.entriesCollection?.items ?? []).flatMap((entry) =>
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
    };
};

export const timelineToMarkdown = ({ title, entries }: TimelineProps): string =>
    markdownBlocks(
        markdownHeading(2, title),
        ...entries.map(({ period, title: entryTitle, place, description }) =>
            markdownBlocks(
                markdownHeading(3, entryTitle),
                markdownMeta(period, place),
                description,
            ),
        ),
    );
