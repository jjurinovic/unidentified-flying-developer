import type { ImageData } from "../components/primitives/image/Image";
import type { RichTextNode } from "../components/primitives/rich-text/RichText";

export const ufoImage: ImageData = {
    src: "/ufo.svg",
    width: 1200,
    height: 800,
    alt: "A flying saucer hovering over an empty field at night",
};

export const alienImage: ImageData = {
    src: "/alien-developer.webp",
    width: 1726,
    height: 1729,
    alt: "A green alien in a hoodie typing at a desk with floating code screens, a saucer-shaped mug and a small cactus",
};

const text = (value: string, ...marks: ("bold" | "italic" | "underline" | "code")[]) => ({
    type: "text" as const,
    value,
    marks,
});

export const richTextContent: RichTextNode[] = [
    {
        type: "paragraph",
        children: [
            text("Sightings of the "),
            text("Unidentified Flying Developer", "bold"),
            text(" have been reported in production since at least 2019. Witnesses describe "),
            text("green lights", "italic"),
            text(", a faint humming of fans and commits pushed at "),
            text("03:14", "code"),
            text("."),
        ],
    },
    { type: "heading-2", children: [text("What we know")] },
    {
        type: "unordered-list",
        children: [
            {
                type: "list-item",
                children: [{ type: "paragraph", children: [text("Writes TypeScript.")] }],
            },
            {
                type: "list-item",
                children: [{ type: "paragraph", children: [text("Never attends standups.")] }],
            },
            {
                type: "list-item",
                children: [
                    {
                        type: "paragraph",
                        children: [
                            text("Leaves "),
                            {
                                type: "link",
                                href: "/blog/crop-circles",
                                children: [text("crop circles")],
                            },
                            text(" in the backlog."),
                        ],
                    },
                ],
            },
        ],
    },
    {
        type: "blockquote",
        children: [
            { type: "paragraph", children: [text("I swear the build was green a second ago.")] },
        ],
    },
    { type: "image", image: ufoImage },
    {
        type: "table",
        children: [
            {
                type: "table-row",
                children: [
                    {
                        type: "table-header-cell",
                        children: [{ type: "paragraph", children: [text("Sighting")] }],
                    },
                    {
                        type: "table-header-cell",
                        children: [{ type: "paragraph", children: [text("Location")] }],
                    },
                    {
                        type: "table-header-cell",
                        children: [{ type: "paragraph", children: [text("Confirmed")] }],
                    },
                ],
            },
            {
                type: "table-row",
                children: [
                    {
                        type: "table-cell",
                        children: [{ type: "paragraph", children: [text("Green lights")] }],
                    },
                    {
                        type: "table-cell",
                        children: [{ type: "paragraph", children: [text("Production")] }],
                    },
                    {
                        type: "table-cell",
                        children: [{ type: "paragraph", children: [text("No")] }],
                    },
                ],
            },
            {
                type: "table-row",
                children: [
                    {
                        type: "table-cell",
                        children: [{ type: "paragraph", children: [text("Friday deploy")] }],
                    },
                    {
                        type: "table-cell",
                        children: [{ type: "paragraph", children: [text("Staging")] }],
                    },
                    {
                        type: "table-cell",
                        children: [{ type: "paragraph", children: [text("Sadly")] }],
                    },
                ],
            },
        ],
    },
    { type: "hr" },
    {
        type: "paragraph",
        children: [
            text("More evidence is available on "),
            { type: "link", href: "https://example.com", children: [text("an external site")] },
            text("."),
        ],
    },
];

export const categoryFilters = [
    { name: "Field notes", slug: "field-notes" },
    { name: "Close encounters", slug: "close-encounters" },
];

export const articleCards = [
    {
        title: "Crop circles in the backlog",
        href: "/blog/crop-circles",
        teaser: "Mysterious patterns appeared in Jira overnight. Nobody admits to creating them.",
        publishedAt: "2026-10-31T00:00:00.000Z",
        image: ufoImage,
        category: categoryFilters[0],
    },
    {
        title: "Abducted by a race condition",
        href: "/blog/race-condition",
        teaser: "It only happened on Fridays, and only when nobody was looking.",
        publishedAt: "2026-09-13T00:00:00.000Z",
        category: categoryFilters[1],
    },
    {
        title: "Close encounters of the merge kind",
        href: "/blog/merge-conflicts",
        teaser: "A field guide to surviving conflicts that came from another branch.",
        publishedAt: "2026-08-02T00:00:00.000Z",
        image: ufoImage,
        category: categoryFilters[0],
    },
];

export const missionReportContent: RichTextNode[] = [
    { type: "heading-2", children: [text("The brief")] },
    {
        type: "paragraph",
        children: [
            text("“Our users find the star too bright in the evening.” Fair. We added a toggle."),
        ],
    },
    { type: "heading-2", children: [text("Lessons learned")] },
    {
        type: "paragraph",
        children: [text("Always ship the light mode too.")],
    },
];

export const missionMapItems = [
    {
        title: "Operation Semicolon",
        href: "/missions/operation-semicolon",
        summary: "Removed every semicolon from a whole planet.",
        status: "completed" as const,
        planetType: "rocky" as const,
    },
    {
        title: "Dark Mode for the Sun",
        href: "/missions/dark-mode-for-the-sun",
        summary: "Shipped on time. The solar system is now freezing.",
        status: "crashed" as const,
        planetType: "gas" as const,
    },
    {
        title: "Legacy Moon Migration",
        href: "/missions/legacy-moon-migration",
        summary: "The moon runs on jQuery 1.4.",
        status: "in-orbit" as const,
        planetType: "ice" as const,
    },
    {
        title: "Ring Buffer",
        href: "/missions/ring-buffer",
        summary: "The rings were a cache all along.",
        status: "completed" as const,
        planetType: "ringed" as const,
    },
];
