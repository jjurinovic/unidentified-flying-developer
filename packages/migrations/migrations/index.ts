import type { ComponentMigration } from "../src/types.ts";
import { getArticleListMigration } from "./articleList.ts";
import { getArticleMigration } from "./article.ts";
import { getAskTheAlienMigration } from "./askTheAlien.ts";
import { getAuthorMigration } from "./author.ts";
import { getCallToActionMigration } from "./callToAction.ts";
import { getCategoryMigration } from "./category.ts";
import { getFaqMigration } from "./faq.ts";
import { getFeaturedArticlesMigration } from "./featuredArticles.ts";
import { getFeaturedProjectsMigration } from "./featuredProjects.ts";
import { getGuestbookMigration } from "./guestbook.ts";
import { getHeroMigration } from "./hero.ts";
import { getMissionMapMigration } from "./missionMap.ts";
import { getMissionMigration } from "./mission.ts";
import { getPageMigration } from "./page.ts";
import { getProjectMigration } from "./project.ts";
import { getQuestionMigration } from "./question.ts";
import { getSeoMigration } from "./seo.ts";
import { getTextBlockMigration } from "./textBlock.ts";
import { getTimelineMigration } from "./timeline.ts";
import { getTimelineEntryMigration } from "./timelineEntry.ts";
import { getSightingMigration } from "./sighting.ts";
import { getSiteSettingsMigration } from "./siteSettings.ts";
import { getStatMigration } from "./stat.ts";
import { getStatsMigration } from "./stats.ts";

export const migrations: ComponentMigration[] = [
    getSeoMigration(),
    getAuthorMigration(),
    getCategoryMigration(),
    getArticleMigration(),
    getMissionMigration(),

    getHeroMigration(),
    getTextBlockMigration(),
    getArticleListMigration(),
    getStatMigration(),
    getStatsMigration(),
    getProjectMigration(),
    getFeaturedProjectsMigration(),
    getFeaturedArticlesMigration(),
    getCallToActionMigration(),
    getTimelineEntryMigration(),
    getTimelineMigration(),
    getSightingMigration(),
    getGuestbookMigration(),
    getQuestionMigration(),
    getAskTheAlienMigration(),
    getFaqMigration(),
    getMissionMapMigration(),
    getPageMigration(),

    getSiteSettingsMigration(),
];
