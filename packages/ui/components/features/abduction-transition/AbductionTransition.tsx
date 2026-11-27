"use client";

import { ViewTransition, type ReactNode, type ViewTransitionInstance } from "react";

interface AbductionTransitionProps {
    children: ReactNode;
}

const VIEWPORT_TOP = "--abduct-viewport-top";
const VIEWPORT_BOTTOM = "--abduct-viewport-bottom";
const ROOT_GROUP = "::view-transition-group(root)";

const isReactRootHiding = (animation: Animation) =>
    !(animation instanceof CSSAnimation) &&
    animation.effect instanceof KeyframeEffect &&
    animation.effect.pseudoElement === ROOT_GROUP;

const abductWholeViewport = ({ name }: ViewTransitionInstance) => {
    const root = document.documentElement;
    const group = getComputedStyle(root, `::view-transition-group(${CSS.escape(name)})`);
    const offset = group.transform === "none" ? 0 : new DOMMatrix(group.transform).m42;
    const top = Math.max(0, -offset);

    root.style.setProperty(VIEWPORT_TOP, `${top}px`);
    root.style.setProperty(VIEWPORT_BOTTOM, `${top + window.innerHeight}px`);
    root.dataset.abduction = "";
    root.getAnimations({ subtree: true })
        .filter(isReactRootHiding)
        .forEach((animation) => {
            animation.cancel();
        });

    return () => {
        delete root.dataset.abduction;
        root.style.removeProperty(VIEWPORT_TOP);
        root.style.removeProperty(VIEWPORT_BOTTOM);
    };
};

export const AbductionTransition = ({ children }: AbductionTransitionProps) => (
    <ViewTransition enter="abduct-in" exit="abduct-out" default="none" onExit={abductWholeViewport}>
        {children}
    </ViewTransition>
);
