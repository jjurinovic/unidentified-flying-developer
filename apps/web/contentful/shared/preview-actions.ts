"use server";

import { draftMode, headers } from "next/headers";
import { redirect } from "next/navigation";

export const exitPreview = async () => {
    const draft = await draftMode();
    draft.disable();

    const requestHeaders = await headers();
    const referer = requestHeaders.get("referer");
    redirect(referer ? new URL(referer).pathname : "/");
};
