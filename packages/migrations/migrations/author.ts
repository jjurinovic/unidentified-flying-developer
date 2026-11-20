import type { ComponentMigration } from "../src/types.ts";
import { imageValidations, focalImageValidations, moveAssetToFocalImage } from "./shared.ts";

export const getAuthorMigration = (): ComponentMigration => ({
    component: "author",
    migrations: {
        1: (migration) => {
            const author = migration
                .createContentType("author")
                .name("Author")
                .displayField("name");

            author.createField("name").name("Name").type("Symbol").required(true);

            author
                .createField("avatar")
                .name("Avatar")
                .type("Link")
                .linkType("Asset")
                .validations(imageValidations);

            author.createField("bio").name("Bio").type("Text").localized(true);
        },
        2: {
            migrate: (migration) => {
                const author = migration.editContentType("author");

                author
                    .createField("photo")
                    .name("Photo")
                    .type("Link")
                    .linkType("Entry")
                    .validations(focalImageValidations);

                author.moveField("photo").afterField("avatar");
            },

            content: (client) =>
                moveAssetToFocalImage(client, {
                    contentType: "author",
                    from: "avatar",
                    to: "photo",
                }),
        },
        3: (migration) => {
            migration.editContentType("author").deleteField("avatar");
        },
        4: (migration) => {
            migration.editContentType("author").name("🏷️ Taxonomy › Author");
        },
    },
});
