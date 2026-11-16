import type { ComponentMigration } from "../src/types.ts";

export function getContactFormMigration(): ComponentMigration {
    return {
        component: "contactForm",
        migrations: {
            1: (migration) => {
                const contactForm = migration
                    .createContentType("contactForm")
                    .name("Contact form")
                    .displayField("internalName");

                contactForm
                    .createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

                contactForm.createField("title").name("Title").type("Symbol").localized(true);

                contactForm.createField("intro").name("Intro").type("Text").localized(true);

                contactForm
                    .createField("successMessage")
                    .name("Success message")
                    .type("Symbol")
                    .localized(true);
            },
        },
    };
}
