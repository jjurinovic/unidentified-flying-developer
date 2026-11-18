import { graphql } from "../graphql";
import { SeoFragment } from "../seo/query";

export const SiteSettingsQuery = graphql(
    `
        query SiteSettings($id: String!, $navigationLimit: Int!, $preview: Boolean!) {
            siteSettings(id: $id, preview: $preview) {
                sys {
                    id
                }
                siteName
                tagline
                footerNote
                socialLinks
                defaultSeo {
                    ...Seo
                }
                mainNavigationCollection(limit: $navigationLimit) {
                    items {
                        sys {
                            id
                        }
                        title
                        slug
                    }
                }
            }
        }
    `,
    [SeoFragment],
);
