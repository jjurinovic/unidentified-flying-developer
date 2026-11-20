import type { MetadataRoute } from "next";
import { getSitemapEntries } from "@/contentful/sitemap/fetch";
import { absoluteUrl } from "@/lib/site";

const sitemap = async (): Promise<MetadataRoute.Sitemap> =>
    (await getSitemapEntries()).map(({ path, lastModified }) => ({
        url: absoluteUrl(path),
        lastModified,
    }));

export default sitemap;
