import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { isOnArticleCards } from "@/contentful/linked-from/lookup";
import { cacheTags } from "@/contentful/shared/cache-tags";
import { contentfulConfig } from "@/contentful/shared/config";
import { secretsMatch } from "@/lib/secret";

interface ContentfulWebhookPayload {
    sys?: {
        id?: string;
        type?: string;
        contentType?: { sys?: { id?: string } };
    };
}

export const POST = async (request: NextRequest) => {
    const secret = request.headers.get("x-revalidate-secret");

    if (!secretsMatch(secret, contentfulConfig.revalidateSecret)) {
        return Response.json({ error: "Invalid secret" }, { status: 401 });
    }

    const payload = (await request.json().catch(() => null)) as ContentfulWebhookPayload | null;
    const sys = payload?.sys;

    if (!sys?.id) {
        return Response.json({ error: "Payload has no sys.id" }, { status: 400 });
    }

    const tags = [cacheTags.entry(sys.id)];
    const contentTypeId = sys.contentType?.sys?.id;

    if (contentTypeId) {
        tags.push(cacheTags.contentType(contentTypeId));
    }

    if (await isOnArticleCards({ id: sys.id, type: sys.type, contentTypeId })) {
        tags.push(cacheTags.articleCards());
    }

    // Editors expect to see published changes on the next reload, so skip stale-while-revalidate.
    for (const tag of tags) {
        revalidateTag(tag, { expire: 0 });
    }

    return Response.json({ revalidated: tags });
};
