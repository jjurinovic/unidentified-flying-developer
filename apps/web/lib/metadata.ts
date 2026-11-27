import type { Metadata } from "next";
import { getSiteSettings } from "@/contentful/site-settings/fetch";
import { markdownPath } from "@/lib/routes";

export const withSiteMetadata = async (path: string, metadata: Metadata): Promise<Metadata> => {
    const { metadata: site } = await getSiteSettings();
    return {
        ...metadata,
        alternates: { canonical: path, types: { "text/markdown": markdownPath(path) } },
        openGraph: { ...site.openGraph, url: path, ...metadata.openGraph },
    };
};
