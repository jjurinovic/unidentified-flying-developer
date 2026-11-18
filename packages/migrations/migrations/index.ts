import type { ComponentMigration } from "../src/types.ts";
import { getArticleListMigration } from "./articleList.ts";
import { getArticleMigration } from "./article.ts";
import { getAuthorMigration } from "./author.ts";
import { getCategoryMigration } from "./category.ts";
import { getHeroMigration } from "./hero.ts";
import { getPageMigration } from "./page.ts";
import { getSeoMigration } from "./seo.ts";
import { getTextBlockMigration } from "./textBlock.ts";
import { getSiteSettingsMigration } from "./siteSettings.ts";
import { getStatMigration } from "./stat.ts";
import { getStatsMigration } from "./stats.ts";

export const migrations: ComponentMigration[] = [
    getSeoMigration(),
    getAuthorMigration(),
    getCategoryMigration(),
    getArticleMigration(),

    getHeroMigration(),
    getTextBlockMigration(),
    getArticleListMigration(),
    getStatMigration(),
    getStatsMigration(),
    getPageMigration(),

    getSiteSettingsMigration(),
];
