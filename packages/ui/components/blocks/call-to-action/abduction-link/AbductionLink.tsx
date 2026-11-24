"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import type { InspectAttributes } from "../../../../utils/inspect";

const ABDUCTION_MS = 1800;
const RESET_MS = 1000;

interface AbductionLinkProps {
    href: string;
    label: string;
    className?: string;
    inspect?: InspectAttributes;
}

const isModifiedClick = (event: MouseEvent) =>
    event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;

export const AbductionLink = ({ href, label, className, inspect }: AbductionLinkProps) => {
    const router = useRouter();
    const internal = href.startsWith("/");

    const navigate = (scene: HTMLElement) => {
        if (internal) {
            router.push(href);
        } else {
            window.location.href = href;
        }
        setTimeout(() => delete scene.dataset.abducting, RESET_MS);
    };

    const abduct = (event: MouseEvent<HTMLAnchorElement>) => {
        const link = event.currentTarget;
        const scene = link.closest<HTMLElement>("[data-scene]");
        const ufo = scene?.querySelector<HTMLElement>("[data-ufo]");
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (isModifiedClick(event) || reducedMotion || !scene || !ufo) {
            return;
        }

        event.preventDefault();

        if (scene.dataset.abducting) {
            return;
        }

        const from = link.getBoundingClientRect();
        const to = ufo.getBoundingClientRect();
        link.style.setProperty(
            "--to-x",
            `${to.left + to.width / 2 - (from.left + from.width / 2)}px`,
        );
        link.style.setProperty(
            "--to-y",
            `${to.top + to.height / 2 - (from.top + from.height / 2)}px`,
        );
        scene.dataset.abducting = "true";

        if (internal) {
            router.prefetch(href);
        }

        setTimeout(() => navigate(scene), ABDUCTION_MS);
    };

    return internal ? (
        <Link href={href} className={className} onClick={abduct} {...inspect}>
            {label}
        </Link>
    ) : (
        <a href={href} className={className} onClick={abduct} {...inspect}>
            {label}
        </a>
    );
};
