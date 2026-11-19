import type { GuestbookProps } from "@ufd/ui/blocks/guestbook/Guestbook";
import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeGuestbook, normalizeSightings } from "./normalize";
import { GuestbookQuery, SightingsQuery } from "./query";

const DEFAULT_LIMIT = 24;

export const getGuestbook = async (id: string): Promise<Omit<GuestbookProps, "action">> => {
    "use cache";
    cacheLife("max");

    const preview = await isPreview();
    const guestbookData = await queryContentful(GuestbookQuery, { id, preview });
    const guestbook = normalizeGuestbook(guestbookData);
    const sightingsData = await queryContentful(SightingsQuery, {
        limit: guestbook.limit ?? DEFAULT_LIMIT,
        preview,
    });

    cacheTag(
        cacheTags.entry(id),
        cacheTags.contentType("sighting"),
        ...entryTagsIn(guestbookData),
        ...entryTagsIn(sightingsData),
    );

    return {
        title: guestbook.title,
        intro: guestbook.intro,
        sightings: normalizeSightings(sightingsData),
    };
};
