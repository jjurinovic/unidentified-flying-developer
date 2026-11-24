import type { StatsProps } from "@ufd/ui/blocks/stats/Stats";
import type { ResultOf } from "../graphql";
import { inspectFields } from "../shared/inspect";
import type { StatsQuery } from "./query";
import { markdownBlocks, markdownHeading, markdownList } from "../shared/markdown";

export const normalizeStats = (
    data: ResultOf<typeof StatsQuery>,
    preview: boolean,
): StatsProps | null => {
    const stats = data.stats;

    if (!stats) {
        return null;
    }

    return {
        title: stats.title ?? undefined,
        inspect: inspectFields(preview, stats.sys.id, { title: "title" }),
        items: (stats.itemsCollection?.items ?? []).flatMap((item) =>
            item?.value && item.label
                ? [
                      {
                          value: item.value,
                          label: item.label,
                          inspect: inspectFields(preview, item.sys.id, {
                              value: "value",
                              label: "label",
                          }),
                      },
                  ]
                : [],
        ),
    };
};

export const statsToMarkdown = ({ title, items }: StatsProps): string =>
    markdownBlocks(
        markdownHeading(2, title),
        markdownList(items.map(({ value, label }) => `**${value}** ${label}`)),
    );
