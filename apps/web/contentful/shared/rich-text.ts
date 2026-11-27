import type { ImageData } from "@ufd/ui/primitives/image/Image";
import type {
    RichTextBlockType,
    RichTextMark,
    RichTextNode,
} from "@ufd/ui/primitives/rich-text/RichText";
import { readFragment, type FragmentOf } from "../graphql";
import { ImageFragment, normalizeImage } from "./image";
import { LinkTargetFragment, normalizeHref } from "./link";

interface ContentfulText {
    nodeType: "text";
    value: string;
    marks: { type: string }[];
}

interface ContentfulNode {
    nodeType: string;
    data: { uri?: string; target?: { sys: { id: string } } };
    content: (ContentfulNode | ContentfulText)[];
}

export interface ContentfulRichText {
    json: unknown;
    links: {
        entries: { hyperlink: readonly (FragmentOf<typeof LinkTargetFragment> | null)[] };
        assets: { block: readonly (FragmentOf<typeof ImageFragment> | null)[] };
    };
}

interface ResolvedLinks {
    hrefs: Map<string, string>;
    images: Map<string, ImageData>;
}

const blockTypes: ReadonlySet<string> = new Set<RichTextBlockType>([
    "paragraph",
    "heading-2",
    "heading-3",
    "heading-4",
    "unordered-list",
    "ordered-list",
    "list-item",
    "blockquote",
    "table",
    "table-row",
    "table-header-cell",
    "table-cell",
]);

const marks: ReadonlySet<string> = new Set<RichTextMark>(["bold", "italic", "underline", "code"]);

const isText = (node: ContentfulNode | ContentfulText): node is ContentfulText =>
    node.nodeType === "text";

const isBlockType = (type: string): type is RichTextBlockType => blockTypes.has(type);

const isMark = (type: string): type is RichTextMark => marks.has(type);

export const normalizeRichText = (body: ContentfulRichText | null | undefined): RichTextNode[] => {
    if (!body || !isDocument(body.json)) {
        return [];
    }
    return normalizeNodes(body.json.content, resolveLinks(body.links));
};

const isDocument = (value: unknown): value is ContentfulNode =>
    typeof value === "object" &&
    value !== null &&
    (value as { nodeType?: unknown }).nodeType === "document";

const resolveLinks = (links: ContentfulRichText["links"]): ResolvedLinks => {
    const hrefs = new Map<string, string>();
    const images = new Map<string, ImageData>();

    for (const data of links.entries.hyperlink) {
        const id = readFragment(LinkTargetFragment, data)?.sys.id;
        const href = normalizeHref(data);

        if (id && href) {
            hrefs.set(id, href);
        }
    }
    for (const data of links.assets.block) {
        const id = readFragment(ImageFragment, data)?.sys.id;
        const image = normalizeImage(data);

        if (id && image) {
            images.set(id, image);
        }
    }

    return { hrefs, images };
};

const normalizeNodes = (
    nodes: (ContentfulNode | ContentfulText)[],
    links: ResolvedLinks,
): RichTextNode[] => nodes.flatMap((node) => normalizeNode(node, links));

const normalizeNode = (
    node: ContentfulNode | ContentfulText,
    links: ResolvedLinks,
): RichTextNode[] => {
    if (isText(node)) {
        return [
            {
                type: "text",
                value: node.value,
                marks: node.marks.map((mark) => mark.type).filter(isMark),
            },
        ];
    }

    const children = normalizeNodes(node.content, links);
    const targetId = node.data.target?.sys.id;

    if (isBlockType(node.nodeType)) {
        return [{ type: node.nodeType, children }];
    }

    switch (node.nodeType) {
        case "hr":
            return [{ type: "hr" }];
        case "hyperlink":
            return node.data.uri ? [{ type: "link", href: node.data.uri, children }] : children;
        case "entry-hyperlink": {
            const href = targetId && links.hrefs.get(targetId);
            return href ? [{ type: "link", href, children }] : children;
        }
        case "embedded-asset-block": {
            const image = targetId && links.images.get(targetId);
            return image ? [{ type: "image", image }] : [];
        }
        default:
            return children;
    }
};
