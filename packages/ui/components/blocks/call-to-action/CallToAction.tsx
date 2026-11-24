import { AbductionLink } from "./abduction-link/AbductionLink";
import { Ufo } from "../../primitives/ufo/Ufo";
import type { Inspect } from "../../../utils/inspect";
import styles from "./CallToAction.module.scss";

export interface CallToActionProps {
    eyebrow?: string;
    headline: string;
    text?: string;
    action?: { label: string; href: string };
    inspect?: Inspect<"eyebrow" | "headline" | "text" | "action">;
}

export const CallToAction = ({ eyebrow, headline, text, action, inspect }: CallToActionProps) => {
    const Headline = eyebrow ? "p" : "h2";

    return (
        <section className={styles.callToAction}>
            {eyebrow && (
                <h2 className={styles.eyebrow} {...inspect?.eyebrow}>
                    {eyebrow}
                </h2>
            )}
            <div className={styles.panel} data-scene>
                <span className={styles.beam} aria-hidden="true" />
                <span className={styles.ufo} data-ufo>
                    <Ufo />
                </span>
                <Headline className={styles.headline} {...inspect?.headline}>
                    {headline}
                </Headline>
                {text && (
                    <p className={styles.text} {...inspect?.text}>
                        {text}
                    </p>
                )}
                {action && (
                    <AbductionLink
                        href={action.href}
                        label={action.label}
                        className={styles.button}
                        inspect={inspect?.action}
                    />
                )}
            </div>
        </section>
    );
};
