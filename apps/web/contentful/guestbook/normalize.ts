import type { GuestbookProps } from "@ufd/ui/blocks/guestbook/Guestbook";
import type { ResultOf } from "../graphql";
import type { GuestbookQuery, SightingsQuery } from "./query";

export const normalizeSightings = (
    data: ResultOf<typeof SightingsQuery>,
): GuestbookProps["sightings"] =>
    (data.sightingCollection?.items ?? []).flatMap((sighting) =>
        sighting?.name && sighting.kind && sighting.message
            ? [
                  {
                      id: sighting.sys.id,
                      name: sighting.name,
                      kind: sighting.kind,
                      location: sighting.location ?? undefined,
                      message: sighting.message,
                      reportedAt: sighting.sys.firstPublishedAt ?? undefined,
                  },
              ]
            : [],
    );

export const normalizeGuestbook = (data: ResultOf<typeof GuestbookQuery>) => ({
    title: data.guestbook?.title ?? undefined,
    intro: data.guestbook?.intro ?? undefined,
    limit: data.guestbook?.limit ?? undefined,
});
