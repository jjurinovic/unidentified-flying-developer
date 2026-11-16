import type { ComponentMigration } from "../src/types.ts";
import { imageValidations } from "./shared.ts";

export function getAuthorMigration(): ComponentMigration {
    return {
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
        },
    };
}
