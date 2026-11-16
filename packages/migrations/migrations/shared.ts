import type { IValidation } from "contentful-migration";

export const slugValidations: IValidation[] = [
    { unique: true },
    {
        regexp: { pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$" },
        message: "Use lowercase letters, numbers and hyphens only.",
    },
];

export const urlValidations: IValidation[] = [
    {
        regexp: {
            pattern:
                "^(ftp|http|https):\\/\\/(\\w+:{0,1}\\w*@)?(\\S+)(:([0-9]+))?(\\/|\\/([\\w#!:.?+=&%@!\\-\\/]))?$",
        },
        message: "Enter a valid URL.",
    },
];

export const imageValidations: IValidation[] = [{ linkMimetypeGroup: ["image"] }];

export const richTextEmbedValidations: IValidation[] = [
    {
        nodes: {
            "embedded-entry-block": [{ linkContentType: ["service", "article"] }],
            "embedded-entry-inline": [{ linkContentType: ["service", "article"] }],
            "entry-hyperlink": [{ linkContentType: ["service", "article"] }],
        },
    },
];
