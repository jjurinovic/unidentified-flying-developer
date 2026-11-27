import type { HeroProps } from "@ufd/ui/blocks/hero/Hero";
import { readFragment, type FragmentOf } from "../graphql";
import { normalizeFocalImage, normalizeImage } from "../shared/image";
import { inspectFields } from "../shared/inspect";
import { normalizeHref } from "../shared/link";
import { HeroFragment } from "./query";
import { markdownBlocks, markdownHeading, markdownLink } from "../shared/markdown";

export const normalizeHero = (
    data: FragmentOf<typeof HeroFragment> | null | undefined,
    preview: boolean,
): HeroProps | undefined => {
    const hero = readFragment(HeroFragment, data);

    if (!hero?.headline) {
        return undefined;
    }

    const ctaHref = normalizeHref(hero.ctaTarget);

    return {
        eyebrow: hero.eyebrow ?? undefined,
        headline: hero.headline,
        subline: hero.subline ?? undefined,
        image: normalizeFocalImage(hero.backgroundImage),
        character: normalizeImage(hero.character),
        sighting: normalizeImage(hero.sighting),
        cta: hero.ctaLabel && ctaHref ? { label: hero.ctaLabel, href: ctaHref } : undefined,
        inspect: inspectFields(preview, hero.sys.id, {
            eyebrow: "eyebrow",
            headline: "headline",
            subline: "subline",
            image: "backgroundImage",
            character: "character",
            sighting: "sighting",
            cta: "ctaLabel",
        }),
    };
};

export const heroToMarkdown = ({ headline, subline, cta }: HeroProps): string =>
    markdownBlocks(markdownHeading(1, headline), subline, cta && markdownLink(cta.label, cta.href));
