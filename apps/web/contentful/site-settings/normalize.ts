import type { FooterProps } from "@ufd/ui/layout/footer/Footer";
import type { HeaderProps } from "@ufd/ui/layout/header/Header";
import type { Metadata } from "next";
import type { ResultOf } from "../graphql";
import { normalizeSeo } from "../seo/normalize";
import { pagePath } from "@/lib/routes";
import type { SiteSettingsQuery } from "./query";

const SOCIAL_LABELS: Record<string, string> = {
    "bsky.app": "Bluesky",
    "codepen.io": "CodePen",
    "dribbble.com": "Dribbble",
    "github.com": "GitHub",
    "gitlab.com": "GitLab",
    "instagram.com": "Instagram",
    "linkedin.com": "LinkedIn",
    "mastodon.social": "Mastodon",
    "stackoverflow.com": "Stack Overflow",
    "x.com": "X",
    "youtube.com": "YouTube",
};

const socialLink = (url: string) => {
    try {
        const host = new URL(url).hostname.replace(/^www\./, "");
        return { label: SOCIAL_LABELS[host] ?? host, href: url };
    } catch {
        return null;
    }
};

export interface SiteSettings {
    header: HeaderProps;
    footer: FooterProps;
    metadata: Metadata;
}

export const normalizeSiteSettings = (data: ResultOf<typeof SiteSettingsQuery>): SiteSettings => {
    const settings = data.siteSettings;
    const siteName = settings?.siteName ?? "";
    const defaultSeo = normalizeSeo(settings?.defaultSeo, { description: settings?.tagline });
    const navigation = (settings?.mainNavigationCollection?.items ?? []).flatMap((page) =>
        page?.title && page.slug ? [{ label: page.title, href: pagePath(page.slug) }] : [],
    );

    return {
        header: { siteName, navigation },
        footer: {
            siteName,
            tagline: settings?.tagline ?? undefined,
            note: settings?.footerNote ?? undefined,
            year: new Date().getFullYear(),
            navigation,
            socialLinks: (settings?.socialLinks ?? []).flatMap((url) => {
                const link = url && socialLink(url);
                return link ? [link] : [];
            }),
        },
        metadata: {
            ...defaultSeo,
            title: siteName ? { template: `%s · ${siteName}`, default: siteName } : undefined,
            openGraph: { siteName: siteName || undefined, ...defaultSeo.openGraph },
        },
    };
};
