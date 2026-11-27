import { graphql } from "../graphql";
import { FocalImageFragment, ImageFragment } from "../shared/image";
import { LinkTargetFragment } from "../shared/link";

export const HeroFragment = graphql(
    `
        fragment Hero on Hero {
            sys {
                id
            }
            eyebrow
            headline
            subline
            backgroundImage {
                ...FocalImage
            }
            character {
                ...Image
            }
            sighting {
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
