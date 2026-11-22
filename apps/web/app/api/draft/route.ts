import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { contentfulConfig } from "@/contentful/shared/config";
import { articlePath, HOME_SLUG, pagePath } from "@/lib/routes";
import { secretsMatch } from "@/lib/secret";

const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const previewPath = (type: string | null, slug: string | null): string | null => {
    if (!slug) {
        return null;
    }

    if (type === "page" && slug === HOME_SLUG) {
        return pagePath(slug);
    }

    if (!SLUG_PATTERN.test(slug)) {
        return null;
    }

    if (type === "page") {
        return pagePath(slug);
    }

    if (type === "article") {
        return articlePath(slug);
    }
    return null;
};

export const GET = async (request: NextRequest) => {
    const { searchParams } = request.nextUrl;

    if (!secretsMatch(searchParams.get("secret"), contentfulConfig.previewSecret)) {
        return new Response("Invalid secret", { status: 401 });
    }

    const path = previewPath(searchParams.get("type"), searchParams.get("slug"));

    if (!path) {
        return new Response("Unknown type or slug", { status: 400 });
    }

    const draft = await draftMode();
    draft.enable();
    redirect(path);
};
