import type { ResultOf } from "../graphql";
import { articlePath, HOME_SLUG, pagePath } from "@/lib/routes";
import type { LlmsQuery } from "./query";

export interface LlmsLink {
    title: string;
    path: string;
    description?: string;
}

export interface LlmsIndex {
    pages: LlmsLink[];
    articles: LlmsLink[];
}

interface LlmsItem {
    title?: string | null;
    slug?: string | null;
    teaser?: string | null;
    seo?: { description?: string | null; noIndex?: boolean | null } | null;
}

const links = (
    items: (LlmsItem | null)[] | undefined,
    toPath: (slug: string) => string,
): LlmsLink[] =>
    (items ?? []).flatMap((item) =>
        item?.title && item.slug && !item.seo?.noIndex
            ? [
                  {
                      title: item.title,
                      path: toPath(item.slug),
                      description: item.seo?.description || item.teaser || undefined,
                  },
              ]
            : [],
    );

const homeFirst = (a: LlmsLink, b: LlmsLink) =>
    Number(b.path === pagePath(HOME_SLUG)) - Number(a.path === pagePath(HOME_SLUG));

export const normalizeLlms = (data: ResultOf<typeof LlmsQuery>): LlmsIndex => ({
    pages: links(data.pageCollection?.items, pagePath).sort(homeFirst),
    articles: links(data.articleCollection?.items, articlePath),
});
