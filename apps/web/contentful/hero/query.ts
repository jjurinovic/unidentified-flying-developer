import { graphql } from "../graphql";
import { FocalImageFragment, ImageFragment } from "../shared/image";
import { LinkTargetFragment } from "../shared/link";

export const HeroFragment = graphql(
    `
        fragment Hero on Hero {
            sys {
                id
            }
            headline
            subline
            backgroundImage {
                ...FocalImage
            }
            character {
                ...Image
            }
            ctaLabel
            ctaTarget {
                ...LinkTarget
            }
        }
    `,
    [FocalImageFragment, ImageFragment, LinkTargetFragment],
);
