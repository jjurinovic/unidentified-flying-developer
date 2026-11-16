import type { IValidation } from "contentful-migration";

export const kebabCaseSlugPattern = "^[a-z0-9]+(-[a-z0-9]+)*$";

export const imageValidations: IValidation[] = [{ linkMimetypeGroup: ["image"] }];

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
