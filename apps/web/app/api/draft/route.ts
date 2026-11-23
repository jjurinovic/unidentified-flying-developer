import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { findPreviewPath } from "@/contentful/linked-from/preview-path";
import { contentfulConfig } from "@/contentful/shared/config";
import { secretsMatch } from "@/lib/secret";

const ID_PATTERN = /^[A-Za-z0-9._-]{1,64}$/;

export const GET = async (request: NextRequest) => {
    const { searchParams } = request.nextUrl;

    if (!secretsMatch(searchParams.get("secret"), contentfulConfig.previewSecret)) {
        return new Response("Invalid secret", { status: 401 });
    }

    const id = searchParams.get("id");

    if (!id || !ID_PATTERN.test(id)) {
        return new Response("Missing or invalid entry id", { status: 400 });
    }

    let path: string | null;

    try {
        path = await findPreviewPath(id);
    } catch (error) {
        console.error(error);
        return new Response("Could not reach Contentful. Please try again.", { status: 502 });
    }

    if (!path) {
        return new Response("This entry is not used on any page or article yet.", {
            status: 404,
        });
    }

    const draft = await draftMode();
    draft.enable();
    redirect(path);
};
