import { graphql } from "../graphql";
import { FocalImageFragment } from "../shared/image";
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
            ctaLabel
            ctaTarget {
                ...LinkTarget
            }
        }
    `,
    [FocalImageFragment, LinkTargetFragment],
);
