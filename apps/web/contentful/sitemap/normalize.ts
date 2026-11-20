import type { ResultOf } from "../graphql";
import { articlePath, pagePath } from "@/lib/routes";
import type { SitemapQuery } from "./query";

export interface SitemapEntry {
    path: string;
    lastModified?: string;
}

interface SitemapItem {
    slug?: string | null;
    sys: { publishedAt?: string | null };
    seo?: { noIndex?: boolean | null } | null;
}

const entries = (
    items: (SitemapItem | null)[] | undefined,
    toPath: (slug: string) => string,
): SitemapEntry[] =>
    (items ?? []).flatMap((item) =>
        item?.slug && !item.seo?.noIndex
            ? [{ path: toPath(item.slug), lastModified: item.sys.publishedAt ?? undefined }]
            : [],
    );

export const normalizeSitemap = (data: ResultOf<typeof SitemapQuery>): SitemapEntry[] => [
    ...entries(data.pageCollection?.items, pagePath),
    ...entries(data.articleCollection?.items, articlePath),
];
