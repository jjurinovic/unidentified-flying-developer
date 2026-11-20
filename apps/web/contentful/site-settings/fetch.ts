import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeSiteSettings } from "./normalize";
import { SiteSettingsQuery } from "./query";

const SITE_SETTINGS_ENTRY_ID = "siteSettings";
const NAVIGATION_LIMIT = 10;

export const getSiteSettings = async () => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const data = await queryContentful(SiteSettingsQuery, {
        id: SITE_SETTINGS_ENTRY_ID,
        navigationLimit: NAVIGATION_LIMIT,
        preview,
    });

    cacheTag(cacheTags.entry(SITE_SETTINGS_ENTRY_ID), ...entryTagsIn(data));
    return normalizeSiteSettings(data);
};
