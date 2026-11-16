import type { ComponentMigration } from "../src/types.ts";

export function getLocalesMigration(): ComponentMigration {
    return {
        component: "locales",
        migrations: {
            1: {
                content: async (client) => {
                    const locales = await client.getLocales();
                    const defaultLocale = locales.find((locale) => locale.default);

                    if (defaultLocale && defaultLocale.code !== "en") {
                        await client.updateLocale(defaultLocale, { code: "en", name: "English" });
                    }

                    if (!locales.some((locale) => locale.code === "de")) {
                        await client.createLocale({
                            code: "de",
                            name: "German",
                            fallbackCode: "en",
                            optional: true,
                        });
                    }
                },
            },
        },
    };
}
