import type { TimelineProps } from "@ufd/ui/blocks/timeline/Timeline";
import type { ResultOf } from "../graphql";
import { inspectFields } from "../shared/inspect";
import type { TimelineQuery } from "./query";
import { markdownBlocks, markdownHeading, markdownMeta } from "../shared/markdown";

export const normalizeTimeline = (
    data: ResultOf<typeof TimelineQuery>,
    preview: boolean,
): TimelineProps | null => {
    const timeline = data.timeline;

    if (!timeline) {
        return null;
    }

    return {
        title: timeline.title ?? undefined,
        inspect: inspectFields(preview, timeline.sys.id, { title: "title" }),
        entries: (timeline.entriesCollection?.items ?? []).flatMap((entry) =>
            entry?.period && entry.title
                ? [
                      {
                          period: entry.period,
                          title: entry.title,
                          place: entry.place ?? undefined,
                          description: entry.description ?? undefined,
                          inspect: inspectFields(preview, entry.sys.id, {
                              period: "period",
                              title: "title",
                              place: "place",
                              description: "description",
                          }),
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
