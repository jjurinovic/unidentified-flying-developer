import type { ComponentMigration } from "../src/types.ts";
import { getLocalesMigration } from "./locales.ts";
import { getPageMigration } from "./page.ts";
import { getSiteSettingsMigration } from "./siteSettings.ts";

export const migrations: ComponentMigration[] = [
    getLocalesMigration(),
    getPageMigration(),
    getSiteSettingsMigration(),
];
