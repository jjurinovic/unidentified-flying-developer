import { Guestbook } from "@ufd/ui/blocks/guestbook/Guestbook";
import { submitSighting } from "@/contentful/guestbook/actions";
import { getGuestbook } from "@/contentful/guestbook/fetch";
import type { BlockProps } from "../types";

export const GuestbookBlock = async ({ id }: BlockProps) => (
    <Guestbook {...await getGuestbook(id)} action={submitSighting} />
);
