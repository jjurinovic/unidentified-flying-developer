import type { ComponentMigration } from "../src/types.ts";

export function getGuestbookMigration(): ComponentMigration {
    return {
        component: "guestbook",
        migrations: {
            1: (migration) => {
                const guestbook = migration
                    .createContentType("guestbook")
                    .name("Guestbook")
                    .displayField("internalName");

                guestbook
                    .createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

                guestbook.createField("title").name("Title").type("Symbol").localized(true);

                guestbook.createField("intro").name("Intro").type("Text").localized(true);
            },
        },
    };
}
