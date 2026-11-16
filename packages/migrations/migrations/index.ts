import type { ComponentMigration } from "../src/types.ts";
import { getArticleMigration } from "./article.ts";
import { getAuthorMigration } from "./author.ts";
import { getCategoryMigration } from "./category.ts";
import { getContactFormMigration } from "./contactForm.ts";
import { getFaqMigration } from "./faq.ts";
import { getGuestbookMigration } from "./guestbook.ts";
import { getHeroMigration } from "./hero.ts";
import { getLinkMigration } from "./link.ts";
import { getLocalesMigration } from "./locales.ts";
import { getNavigationMigration } from "./navigation.ts";
import { getNavItemMigration } from "./navItem.ts";
import { getPageMigration } from "./page.ts";
import { getPollMigration } from "./poll.ts";
import { getRichTextSectionMigration } from "./richTextSection.ts";
import { getSeoMigration } from "./seo.ts";
import { getServiceGridMigration } from "./serviceGrid.ts";
import { getServiceMigration } from "./service.ts";
import { getSiteSettingsMigration } from "./siteSettings.ts";
import { getStatsMigration } from "./stats.ts";
import { getTimelineMigration } from "./timeline.ts";

export const migrations: ComponentMigration[] = [
    getLocalesMigration(),

    getSeoMigration(),
    getAuthorMigration(),
    getCategoryMigration(),
    getServiceMigration(),

    getArticleMigration(),
    getHeroMigration(),
    getStatsMigration(),
    getServiceGridMigration(),
    getTimelineMigration(),
    getFaqMigration(),
    getRichTextSectionMigration(),
    getPollMigration(),
    getGuestbookMigration(),
    getContactFormMigration(),
    getPageMigration(),

    getLinkMigration(),
    getNavItemMigration(),
    getNavigationMigration(),
    getSiteSettingsMigration(),
];
