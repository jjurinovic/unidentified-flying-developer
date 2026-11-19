import type { StatsProps } from "@ufd/ui/blocks/stats/Stats";
import type { ResultOf } from "../graphql";
import type { StatsQuery } from "./query";

export const normalizeStats = (data: ResultOf<typeof StatsQuery>): StatsProps => ({
    title: data.stats?.title ?? undefined,
    items: (data.stats?.itemsCollection?.items ?? []).flatMap((item) =>
        item?.value && item.label ? [{ value: item.value, label: item.label }] : [],
    ),
});
