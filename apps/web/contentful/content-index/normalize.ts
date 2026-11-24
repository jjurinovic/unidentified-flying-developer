import { articlePath, HOME_SLUG, missionPath, pagePath } from "@/lib/routes";
import { readFragment, type ResultOf } from "../graphql";
import { type ContentIndexQuery, IndexedSeoFragment } from "./query";

type ContentIndexResult = ResultOf<typeof ContentIndexQuery>;
type PageItem = NonNullable<ContentIndexResult["pageCollection"]>["items"][number];
type ArticleItem = NonNullable<ContentIndexResult["articleCollection"]>["items"][number];
type MissionItem = NonNullable<ContentIndexResult["missionCollection"]>["items"][number];

export interface IndexedEntry {
    slug: string;
    path: string;
    title?: string;
    description?: string;
    lastModified?: string;
    noIndex: boolean;
}

export interface ContentIndex {
    pages: IndexedEntry[];
    articles: IndexedEntry[];
    missions: IndexedEntry[];
}

export interface SitemapEntry {
    path: string;
    lastModified?: string;
}

export interface LlmsLink {
    title: string;
    path: string;
    description?: string;
}

const indexedEntries = (
    items: readonly (PageItem | ArticleItem | MissionItem)[] | undefined,
    toPath: (slug: string) => string,
): IndexedEntry[] =>
    (items ?? []).flatMap((item) => {
        if (!item?.slug) {
            return [];
        }

        const seo = readFragment(IndexedSeoFragment, item.seo);
        const teaser =
            "teaser" in item ? item.teaser : "summary" in item ? item.summary : undefined;
        return [
            {
                slug: item.slug,
                path: toPath(item.slug),
                title: item.title ?? undefined,
                description: seo?.description || teaser || undefined,
                lastModified: item.sys.publishedAt ?? undefined,
                noIndex: Boolean(seo?.noIndex),
            },
        ];
    });

export const normalizeContentIndex = (data: ContentIndexResult): ContentIndex => ({
    pages: indexedEntries(data.pageCollection?.items, pagePath),
    articles: indexedEntries(data.articleCollection?.items, articlePath),
    missions: indexedEntries(data.missionCollection?.items, missionPath),
});

export const sitemapEntries = ({ pages, articles, missions }: ContentIndex): SitemapEntry[] =>
    [...pages, ...articles, ...missions]
        .filter((entry) => !entry.noIndex)
        .map(({ path, lastModified }) => ({ path, lastModified }));

const llmsLinks = (entries: IndexedEntry[]): LlmsLink[] =>
    entries.flatMap(({ title, path, description, noIndex }) =>
        title && !noIndex ? [{ title, path, description }] : [],
    );

const homeFirst = (a: LlmsLink, b: LlmsLink) =>
    Number(b.path === pagePath(HOME_SLUG)) - Number(a.path === pagePath(HOME_SLUG));

export const llmsIndex = ({ pages, articles, missions }: ContentIndex) => ({
    pages: llmsLinks(pages).sort(homeFirst),
    articles: llmsLinks(articles),
    missions: llmsLinks(missions),
});
