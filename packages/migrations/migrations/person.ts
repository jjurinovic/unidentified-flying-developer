import type { ComponentMigration } from "../src/types.ts";

export function getPersonMigration(): ComponentMigration {
    return {
        component: "person",
        migrations: {
            1: (migration) => {
                const person = migration
                    .createContentType("person")
                    .name("Person")
                    .displayField("name");

                person.createField("name").name("Name").type("Symbol").required(true);
                person.createField("bio").name("Bio").type("Text");
            },

            2: (migration) => {
                const person = migration.editContentType("person");

                person.createField("photo").name("Photo").type("Link").linkType("Asset");
            },
        },
    };
}
