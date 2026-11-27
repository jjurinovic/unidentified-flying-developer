import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { Image, type ImageData } from "../image/Image";
import styles from "./RichText.module.scss";

export type RichTextMark = "bold" | "italic" | "underline" | "code";

export type RichTextBlockType =
    | "paragraph"
    | "heading-2"
    | "heading-3"
    | "heading-4"
    | "unordered-list"
    | "ordered-list"
    | "list-item"
    | "blockquote"
    | "table"
    | "table-row"
    | "table-header-cell"
    | "table-cell";

export type RichTextNode =
    | { type: "text"; value: string; marks: RichTextMark[] }
    | { type: RichTextBlockType; children: RichTextNode[] }
    | { type: "link"; href: string; children: RichTextNode[] }
    | { type: "image"; image: ImageData }
    | { type: "hr" };

export interface RichTextProps {
    content: RichTextNode[];
}

const blockElements = {
    paragraph: "p",
    "heading-2": "h2",
    "heading-3": "h3",
    "heading-4": "h4",
    "unordered-list": "ul",
    "ordered-list": "ol",
    "list-item": "li",
    blockquote: "blockquote",
    table: "table",
    "table-row": "tr",
    "table-header-cell": "th",
    "table-cell": "td",
} as const satisfies Record<RichTextBlockType, string>;

const markElements = {
    bold: "strong",
    italic: "em",
    underline: "u",
    code: "code",
} as const satisfies Record<RichTextMark, string>;

export const RichText = ({ content }: RichTextProps) => (
    <div className={styles.richText}>{renderNodes(content)}</div>
);

const renderNodes = (nodes: RichTextNode[]): ReactNode =>
    nodes.map((node, index) => <Fragment key={index}>{renderNode(node)}</Fragment>);

const isHeaderRow = (row: RichTextNode | undefined): boolean =>
    row !== undefined &&
    "children" in row &&
    row.children.length > 0 &&
    row.children.every((cell) => cell.type === "table-header-cell");

const renderTable = (rows: RichTextNode[]): ReactNode => {
    const headRows = isHeaderRow(rows[0]) ? rows.slice(0, 1) : [];
    const bodyRows = rows.slice(headRows.length);

    return (
        <div className={styles.table} role="region" aria-label="Table" tabIndex={0}>
            <table>
                {headRows.length > 0 && <thead>{renderNodes(headRows)}</thead>}
                <tbody>{renderNodes(bodyRows)}</tbody>
            </table>
        </div>
    );
};

const renderNode = (node: RichTextNode): ReactNode => {
    switch (node.type) {
        case "text":
            return node.marks.reduce<ReactNode>((children, mark) => {
                const Element = markElements[mark];
                return <Element>{children}</Element>;
            }, node.value);
        case "link":
            return node.href.startsWith("/") ? (
                <Link href={node.href}>{renderNodes(node.children)}</Link>
            ) : (
                <a href={node.href}>{renderNodes(node.children)}</a>
            );
        case "image":
            return (
                <figure className={styles.figure}>
                    <Image image={node.image} sizes="(min-width: 768px) 720px, 100vw" />
                </figure>
            );
        case "hr":
            return <hr />;
        case "table":
            return renderTable(node.children);
        default: {
            const Element = blockElements[node.type];
            return <Element>{renderNodes(node.children)}</Element>;
        }
    }
};
