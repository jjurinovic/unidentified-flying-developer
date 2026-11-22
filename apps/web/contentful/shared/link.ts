import { articlePath, pagePath } from "@/lib/routes";
import { graphql, readFragment, type FragmentOf } from "../graphql";

export const LinkTargetFragment = graphql(`
    fragment LinkTarget on Entry {
        __typename
        sys {
            id
        }
        ... on Page {
            slug
        }
        ... on Article {
            slug
        }
    }
`);

export const normalizeHref = (
    data: FragmentOf<typeof LinkTargetFragment> | null | undefined,
): string | undefined => {
    const target = readFragment(LinkTargetFragment, data);

    if (!target || !("slug" in target) || !target.slug) {
        return undefined;
    }

    switch (target.__typename) {
        case "Page":
            return pagePath(target.slug);
        case "Article":
            return articlePath(target.slug);
        default:
            return undefined;
    }
};
