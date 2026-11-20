import type { StatsProps } from "@ufd/ui/blocks/stats/Stats";
import type { ResultOf } from "../graphql";
import type { StatsQuery } from "./query";
import { markdownBlocks, markdownHeading, markdownList } from "../shared/markdown";

export const normalizeStats = (data: ResultOf<typeof StatsQuery>): StatsProps => ({
    title: data.stats?.title ?? undefined,
    items: (data.stats?.itemsCollection?.items ?? []).flatMap((item) =>
        item?.value && item.label ? [{ value: item.value, label: item.label }] : [],
    ),
});

export const statsToMarkdown = ({ title, items }: StatsProps): string =>
    markdownBlocks(
        markdownHeading(2, title),
        markdownList(items.map(({ value, label }) => `**${value}** ${label}`)),
    );
