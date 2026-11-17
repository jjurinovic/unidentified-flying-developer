import type { SiteFooterProps } from "@ufd/ui/site-footer/SiteFooter";
import type { SiteHeaderProps } from "@ufd/ui/site-header/SiteHeader";
import type { Metadata } from "next";
import type { ResultOf } from "../graphql";
import { normalizeSeo } from "../seo/normalize";
import { pagePath } from "@/lib/routes";
import type { SiteSettingsQuery } from "./query";

export interface SiteSettings {
    header: SiteHeaderProps;
    footer: SiteFooterProps;
    metadata: Metadata;
}

export const normalizeSiteSettings = (data: ResultOf<typeof SiteSettingsQuery>): SiteSettings => {
    const settings = data.siteSettings;
    const siteName = settings?.siteName ?? "";
    const defaultSeo = normalizeSeo(settings?.defaultSeo, { description: settings?.tagline });

    return {
        header: {
            siteName,
            navigation: (settings?.mainNavigationCollection?.items ?? []).flatMap((page) =>
                page?.title && page.slug ? [{ label: page.title, href: pagePath(page.slug) }] : [],
            ),
        },
        footer: {
            tagline: settings?.tagline ?? undefined,
            note: settings?.footerNote ?? undefined,
        },
        metadata: {
            ...defaultSeo,
            title: siteName ? { template: `%s · ${siteName}`, default: siteName } : undefined,
            openGraph: { siteName: siteName || undefined, ...defaultSeo.openGraph },
        },
    };
};
