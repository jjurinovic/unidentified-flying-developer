"use client";

import styles from "./BeamMeUp.module.scss";

const FOCUSABLE = "a[href], button:not([disabled])";

const beamUp = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
    document.querySelector<HTMLElement>(FOCUSABLE)?.focus({ preventScroll: true });
};

export const BeamMeUp = () => (
    <button type="button" className={styles.button} onClick={beamUp}>
        Beam me up ↑
    </button>
);
