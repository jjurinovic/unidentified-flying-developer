import type { MetadataRoute } from "next";
import { getContentIndex } from "@/contentful/content-index/fetch";
import { sitemapEntries } from "@/contentful/content-index/normalize";
import { absoluteUrl } from "@/lib/site";

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
    const index = await getContentIndex();
    return sitemapEntries(index).map(({ path, lastModified }) => ({
        url: absoluteUrl(path),
        lastModified,
    }));
};

export default sitemap;
