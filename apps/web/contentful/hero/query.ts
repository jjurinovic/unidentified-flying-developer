import { graphql } from "../graphql";
import { ImageFragment } from "../shared/image";
import { LinkTargetFragment } from "../shared/link";

export const HeroFragment = graphql(
    `
        fragment Hero on Hero {
            sys {
                id
            }
            headline
            subline
            image {
                ...Image
            }
            ctaLabel
            ctaTarget {
                ...LinkTarget
            }
        }
    `,
    [ImageFragment, LinkTargetFragment],
);
