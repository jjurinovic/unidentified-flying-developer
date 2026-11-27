import type { IValidation } from "contentful-migration";
import { link, type ContentfulClient, type Entry, type Sys } from "../src/client.ts";

export const kebabCaseSlugPattern = "^[a-z0-9]+(-[a-z0-9]+)*$";

export const imageValidations: IValidation[] = [{ linkMimetypeGroup: ["image"] }];

export const FOCAL_IMAGE_CONTENT_TYPE = "imageWithFocalPoint";

export const focalImageValidations: IValidation[] = [
    { linkContentType: [FOCAL_IMAGE_CONTENT_TYPE] },
];

interface Asset {
    sys: Sys;
    fields: {
        title?: Record<string, string>;
        file?: Record<string, { details?: { image?: { width: number; height: number } } }>;
    };
}

const inLocale = <T>(values: Record<string, T> | undefined, locale: string): T | undefined =>
    values?.[locale] ?? Object.values(values ?? {})[0];

export const moveAssetToFocalImage = async (
    client: ContentfulClient,
    { contentType, from, to }: { contentType: string; from: string; to: string },
) => {
    const locale = await client.getDefaultLocale();
    const { items } = await client.getEntries({
        content_type: contentType,
        [`fields.${from}[exists]`]: "true",
        limit: "1000",
    });

    for (const entry of items) {
        const assetLinks = entry.fields[from] as Record<string, { sys: { id: string } }>;
        const focalImageLinks: Record<string, unknown> = {};

        for (const [entryLocale, assetLink] of Object.entries(assetLinks)) {
            const assetId = assetLink.sys.id;
            const asset = await client.request<Asset>("GET", `/assets/${assetId}`);
            const size = inLocale(asset.fields.file, locale)?.details?.image;

            const focalImage = await client.createEntry(
                FOCAL_IMAGE_CONTENT_TYPE,
                {
                    title: inLocale(asset.fields.title, locale) || assetId,
                    image: link(assetId, "Asset"),
                    focalPoint: {
                        focalPoint: {
                            x: Math.round((size?.width ?? 0) / 2),
                            y: Math.round((size?.height ?? 0) / 2),
                        },
                    },
                },
                { publish: Boolean(asset.sys.publishedVersion) },
            );
            focalImageLinks[entryLocale] = link(focalImage.sys.id);
        }

        const wasPublished = entry.sys.publishedVersion === entry.sys.version - 1;
        const updated = await client.request<Entry>("PUT", `/entries/${entry.sys.id}`, {
            body: { fields: { ...entry.fields, [to]: focalImageLinks } },
            headers: { "X-Contentful-Version": String(entry.sys.version) },
        });

        if (wasPublished) {
            await client.publishEntry(updated);
        }
        console.log(`  ${contentType} ${entry.sys.id}: ${from} → ${to}`);
    }
};

export const richTextWithTablesValidations: IValidation[] = [
    {
        enabledNodeTypes: [
            "heading-2",
            "heading-3",
            "heading-4",
            "ordered-list",
            "unordered-list",
            "blockquote",
            "table",
            "hr",
            "hyperlink",
            "entry-hyperlink",
            "embedded-asset-block",
        ],
        message: "Use headings, lists, quotes, tables, links and images.",
    },
    {
        enabledMarks: ["bold", "italic", "underline", "code"],
        message: "Use bold, italic, underline or code.",
    },
    {
        nodes: {
            "entry-hyperlink": [{ linkContentType: ["page", "article"] }],
        },
    },
];

export const richTextValidations: IValidation[] = [
    {
        enabledNodeTypes: [
            "heading-2",
            "heading-3",
            "heading-4",
            "ordered-list",
            "unordered-list",
            "blockquote",
            "hr",
            "hyperlink",
            "entry-hyperlink",
            "embedded-asset-block",
        ],
        message: "Use headings, lists, quotes, links and images.",
    },
    {
        enabledMarks: ["bold", "italic", "underline", "code"],
        message: "Use bold, italic, underline or code.",
    },
    {
        nodes: {
            "entry-hyperlink": [{ linkContentType: ["page", "article"] }],
        },
    },
];
