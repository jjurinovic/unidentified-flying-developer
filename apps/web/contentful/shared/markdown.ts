import type { ImageData } from "@ufd/ui/primitives/image/Image";
import type { RichTextMark, RichTextNode } from "@ufd/ui/primitives/rich-text/RichText";
import { formatDate } from "@ufd/ui/utils/format";
import { absoluteUrl } from "@/lib/site";

type Part = string | false | null | undefined;

const MARKS: Record<RichTextMark, string> = {
    bold: "**",
    italic: "_",
    underline: "",
    code: "`",
};

export const markdownBlocks = (...parts: Part[]): string =>
    parts
        .filter((part): part is string => typeof part === "string" && part.trim() !== "")
        .join("\n\n");

export const markdownHeading = (level: number, text: string | undefined): string =>
    text ? `${"#".repeat(level)} ${text}` : "";

export const markdownLink = (label: string, href: string): string =>
    `[${label}](${absoluteUrl(href)})`;

export const markdownList = (items: string[]): string =>
    items.map((item) => `- ${item}`).join("\n");

export const markdownMeta = (...parts: Part[]): string =>
    parts.filter((part): part is string => Boolean(part)).join(" · ");

export const markdownDate = (isoDate: string | undefined): string | undefined =>
    isoDate ? formatDate(isoDate) : undefined;

export const markdownImage = (image: ImageData): string => `![${image.alt}](${image.src})`;

const wrap = (text: string, marker: string): string => {
    const match = /^(\s*)([\s\S]*?)(\s*)$/.exec(text);

    if (!marker || !match?.[2]) {
        return text;
    }
    return `${match[1]}${marker}${match[2]}${marker}${match[3]}`;
};

const indent = (text: string, marker: string): string => {
    const [first = "", ...rest] = text.split("\n");
    const padding = " ".repeat(marker.length);
    return [`${marker}${first}`, ...rest.map((line) => (line ? `${padding}${line}` : line))].join(
        "\n",
    );
};

const inline = (nodes: RichTextNode[]): string => nodes.map(inlineNode).join("");

const inlineNode = (node: RichTextNode): string => {
    switch (node.type) {
        case "text":
            return node.marks.reduce((text, mark) => wrap(text, MARKS[mark]), node.value);
        case "link":
            return markdownLink(inline(node.children), node.href);
        default:
            return block(node);
    }
};

const listItems = (items: RichTextNode[], ordered: boolean): string =>
    items
        .map((item, index) => {
            const content = "children" in item ? item.children.map(block).join("\n") : block(item);
            return indent(content, ordered ? `${index + 1}. ` : "- ");
        })
        .join("\n");

const tableCell = (cell: RichTextNode): string =>
    ("children" in cell ? cell.children.map(block).join(" ") : block(cell))
        .replace(/\s*\n\s*/g, " ")
        .replace(/\|/g, "\\|");

const tableRow = (row: RichTextNode): string =>
    `| ${("children" in row ? row.children : []).map(tableCell).join(" | ")} |`;

const table = (rows: RichTextNode[]): string => {
    const [head, ...body] = rows;

    if (!head) {
        return "";
    }

    const columns = "children" in head ? head.children.length : 1;
    const divider = `| ${Array.from({ length: columns }, () => "---").join(" | ")} |`;
    return [tableRow(head), divider, ...body.map(tableRow)].join("\n");
};

const block = (node: RichTextNode): string => {
    switch (node.type) {
        case "paragraph":
            return inline(node.children);
        case "heading-2":
            return `## ${inline(node.children)}`;
        case "heading-3":
            return `### ${inline(node.children)}`;
        case "heading-4":
            return `#### ${inline(node.children)}`;
        case "unordered-list":
            return listItems(node.children, false);
        case "ordered-list":
            return listItems(node.children, true);
        case "list-item":
            return node.children.map(block).join("\n");
        case "blockquote":
            return markdownBlocks(...node.children.map(block))
                .split("\n")
                .map((line) => (line ? `> ${line}` : ">"))
                .join("\n");
        case "image":
            return markdownImage(node.image);
        case "hr":
            return "---";
        case "table":
            return table(node.children);
        case "table-row":
            return tableRow(node);
        case "table-header-cell":
        case "table-cell":
            return tableCell(node);
        default:
            return inlineNode(node);
    }
};

export const richTextToMarkdown = (nodes: RichTextNode[]): string =>
    markdownBlocks(...nodes.map(block));
