import type { ComponentMigration } from "../src/types.ts";
import { imageValidations, richTextValidations, richTextWithTablesValidations } from "./shared.ts";

export const getTextBlockMigration = (): ComponentMigration => ({
    component: "textBlock",
    migrations: {
        1: (migration) => {
            const textBlock = migration
                .createContentType("textBlock")
                .name("Text block")
                .displayField("internalName");

            textBlock
                .createField("internalName")
                .name("Internal name")
                .type("Symbol")
                .required(true);

            textBlock
                .createField("body")
                .name("Body")
                .type("RichText")
                .required(true)
                .localized(true)
                .validations(richTextValidations);
        },
        2: (migration) => {
            migration.editContentType("textBlock").name("🧱 Block › Text block");
        },
        3: (migration) => {
            migration
                .editContentType("textBlock")
                .editField("body")
                .validations(richTextWithTablesValidations);
        },
        4: (migration) => {
            const textBlock = migration.editContentType("textBlock");

            textBlock.createField("title").name("Title").type("Symbol").localized(true);

            textBlock.moveField("title").beforeField("body");
            textBlock.changeFieldControl("title", "builtin", "singleLine", {
                helpText: "Optional. Shown as a label next to the text, like other blocks.",
            });
        },
        5: (migration) => {
            const textBlock = migration.editContentType("textBlock");

            textBlock
                .createField("image")
                .name("Image")
                .type("Link")
                .linkType("Asset")
                .validations(imageValidations);
            textBlock
                .createField("imageCaption")
                .name("Image caption")
                .type("Symbol")
                .localized(true);

            textBlock.moveField("image").afterField("title");
            textBlock.moveField("imageCaption").afterField("image");
            textBlock.changeFieldControl("image", "builtin", "assetLinkEditor", {
                helpText: "Optional. Shown as a tilted instant photo next to the text.",
            });
            textBlock.changeFieldControl("imageCaption", "builtin", "singleLine", {
                helpText: "Written under the photo, e.g. Exhibit A. Unconfirmed.",
            });
        },
    },
});
