import type { ContentfulClient } from "../src/client.ts";
import type { ComponentMigration } from "../src/types.ts";

export const getGuestbookMigration = (): ComponentMigration => ({
    component: "guestbook",
    migrations: {
        1: (migration) => {
            const guestbook = migration
                .createContentType("guestbook")
                .name("Guestbook")
                .description("A form for sighting reports and the published reports below it.")
                .displayField("internalName");

            guestbook
                .createField("internalName")
                .name("Internal name")
                .type("Symbol")
                .required(true);

            guestbook.createField("title").name("Title").type("Symbol").localized(true);

            guestbook
                .createField("intro")
                .name("Intro")
                .type("Text")
                .localized(true)
                .validations([{ size: { max: 280 } }]);

            guestbook
                .createField("limit")
                .name("Limit")
                .type("Integer")
                .validations([{ range: { min: 1, max: 100 } }]);

            guestbook.changeFieldControl("limit", "builtin", "numberEditor", {
                helpText: "How many published sightings to show. Defaults to 24.",
            });
        },
        2: (migration) => {
            migration.editContentType("guestbook").name("🧱 Block › Guestbook");
        },
    },
});

export const deleteGuestbookEntries = async (client: ContentfulClient) => {
    for (const contentType of ["guestbook", "sighting"]) {
        const { items } = await client.getEntries({ content_type: contentType, limit: "1000" });
        for (const entry of items) {
            await client.deleteEntry(entry.sys.id);
            console.log(`  deleted ${contentType} ${entry.sys.id}`);
        }
    }
};
