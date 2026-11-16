import type { ComponentMigration } from "../src/types.ts";
import { urlValidations } from "./shared.ts";

export function getLinkMigration(): ComponentMigration {
    return {
        component: "link",
        migrations: {
            1: (migration) => {
                const link = migration
                    .createContentType("link")
                    .name("Link")
                    .displayField("internalName");

                link.createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

                link.createField("label")
                    .name("Label")
                    .type("Symbol")
                    .required(true)
                    .localized(true);

                link.createField("type")
                    .name("Type")
                    .type("Symbol")
                    .required(true)
                    .validations([{ in: ["internal", "external", "anchor"] }]);

                link.createField("page")
                    .name("Page")
                    .type("Link")
                    .linkType("Entry")
                    .validations([{ linkContentType: ["page", "article"] }]);

                link.createField("url").name("URL").type("Symbol").validations(urlValidations);

                link.createField("anchor").name("Anchor").type("Symbol");

                link.createField("openInNewTab").name("Open in new tab").type("Boolean");

                link.createField("variant")
                    .name("Variant")
                    .type("Symbol")
                    .validations([{ in: ["primary", "secondary", "text"] }]);

                link.changeFieldControl("type", "builtin", "dropdown");

                link.changeFieldControl("variant", "builtin", "dropdown");
            },
        },
    };
}
