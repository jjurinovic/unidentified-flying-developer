import type { ComponentMigration } from "../src/types.ts";

export const getFeaturedProjectsMigration = (): ComponentMigration => ({
    component: "featuredProjects",
    migrations: {
        1: (migration) => {
            const featuredProjects = migration
                .createContentType("featuredProjects")
                .name("Featured projects")
                .description("One big and up to two smaller project cards.")
                .displayField("internalName");

            featuredProjects
                .createField("internalName")
                .name("Internal name")
                .type("Symbol")
                .required(true);

            featuredProjects.createField("title").name("Title").type("Symbol").localized(true);

            featuredProjects
                .createField("projects")
                .name("Projects")
                .type("Array")
                .required(true)
                .validations([{ size: { min: 1, max: 3 } }])
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [{ linkContentType: ["project"] }],
                });

            featuredProjects.changeFieldControl("projects", "builtin", "entryLinksEditor", {
                helpText: "The first project is shown big.",
            });
        },
    },
});
