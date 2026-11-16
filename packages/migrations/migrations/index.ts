import type { ComponentMigration } from "../src/types.ts";
import { getArticleListMigration } from "./articleList.ts";
import { getArticleMigration } from "./article.ts";
import { getAuthorMigration } from "./author.ts";
import { getCategoryMigration } from "./category.ts";
import { getHeroMigration } from "./hero.ts";
import { getPageMigration } from "./page.ts";
import { getRichTextMigration } from "./richText.ts";
import { getSeoMigration } from "./seo.ts";
import { getSiteSettingsMigration } from "./siteSettings.ts";

export const migrations: ComponentMigration[] = [
    getSeoMigration(),
    getAuthorMigration(),
    getCategoryMigration(),
    getArticleMigration(),

    getHeroMigration(),
    getRichTextMigration(),
    getArticleListMigration(),
    getPageMigration(),

    getSiteSettingsMigration(),
];
