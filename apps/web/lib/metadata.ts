import type { Metadata } from "next";
import { getSiteSettings } from "@/contentful/site-settings/fetch";

export const withSiteMetadata = async (metadata: Metadata): Promise<Metadata> => {
    const { metadata: site } = await getSiteSettings();
    return { ...metadata, openGraph: { ...site.openGraph, ...metadata.openGraph } };
};
