import type { ComponentMigration } from "../src/types.ts";

export function getPollMigration(): ComponentMigration {
    return {
        component: "poll",
        migrations: {
            1: (migration) => {
                const poll = migration
                    .createContentType("poll")
                    .name("Poll")
                    .displayField("internalName");

                poll.createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

                poll.createField("question")
                    .name("Question")
                    .type("Symbol")
                    .required(true)
                    .localized(true);

                poll.createField("options")
                    .name("Options")
                    .type("Array")
                    .required(true)
                    .localized(true)
                    .items({ type: "Symbol" })
                    .validations([{ size: { min: 2, max: 6 } }]);

                poll.createField("closesAt").name("Closes at").type("Date");

                poll.changeFieldControl("options", "builtin", "listInput");
            },
        },
    };
}
