import type { ComponentMigration } from "../src/types.ts";

export const getQuestionMigration = (): ComponentMigration => ({
    component: "question",
    migrations: {
        1: (migration) => {
            const question = migration
                .createContentType("question")
                .name("🧱 Block › Ask the alien › Question")
                .description(
                    "Sent by visitors through the Ask the alien form. Write an answer and publish to show it on the site.",
                )
                .displayField("question");

            question
                .createField("name")
                .name("Name")
                .type("Symbol")
                .required(true)
                .validations([{ size: { min: 1, max: 40 } }]);

            question
                .createField("email")
                .name("Email")
                .type("Symbol")
                .validations([
                    { regexp: { pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$" } },
                    { size: { max: 120 } },
                ]);

            question
                .createField("question")
                .name("Question")
                .type("Text")
                .required(true)
                .validations([{ size: { min: 1, max: 300 } }]);

            question
                .createField("answer")
                .name("Answer")
                .type("Text")
                .validations([{ size: { max: 1000 } }]);

            question.changeFieldControl("email", "builtin", "singleLine", {
                helpText: "Only for replying by email. Never shown on the site.",
            });
            question.changeFieldControl("answer", "builtin", "multipleLine", {
                helpText: "Only questions with an answer are shown on the site.",
            });
        },
        2: (migration) => {
            const question = migration.editContentType("question");

            question.createField("keepPrivate").name("Keep private").type("Boolean");

            question.moveField("keepPrivate").afterField("email");
            question.changeFieldControl("keepPrivate", "builtin", "boolean", {
                helpText:
                    "Set by the visitor. Private questions are never shown on the site, even with an answer. Reply by email.",
            });
        },
        3: (migration) => {
            const question = migration.editContentType("question");

            question.deleteField("email");
            question.changeFieldControl("name", "builtin", "singleLine", {
                helpText: "A random pilot number given by the form. Visitors stay anonymous.",
            });
            question.changeFieldControl("keepPrivate", "builtin", "boolean", {
                helpText:
                    "Set when the visitor unticks Publish with an answer. Private questions are never shown on the site.",
            });
        },
    },
});
