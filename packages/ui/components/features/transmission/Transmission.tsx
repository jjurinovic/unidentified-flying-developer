"use client";

import Link from "next/link";
import { useEffect, useId, useState, type AnimationEvent } from "react";
import { Button } from "../../primitives/button/Button";
import { Ufo } from "../../primitives/ufo/Ufo";
import styles from "./Transmission.module.scss";

export const TRANSMISSION_STORAGE_KEY = "ufd:transmission-received";
const ARRIVAL_DELAY_MS = 1200;

type Phase = "waiting" | "arriving" | "leaving" | "gone";

export interface TransmissionProps {
    title: string;
    message: string;
    acceptLabel: string;
    link?: { label: string; href: string };
}

const wasReceived = () => {
    try {
        return localStorage.getItem(TRANSMISSION_STORAGE_KEY) !== null;
    } catch {
        return false;
    }
};

const markReceived = () => {
    try {
        localStorage.setItem(TRANSMISSION_STORAGE_KEY, new Date().toISOString());
    } catch {
        return;
    }
};

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const Transmission = ({ title, message, acceptLabel, link }: TransmissionProps) => {
    const id = useId();
    const [phase, setPhase] = useState<Phase>("waiting");

    useEffect(() => {
        if (wasReceived()) {
            return;
        }
        const timer = setTimeout(() => setPhase("arriving"), ARRIVAL_DELAY_MS);
        return () => clearTimeout(timer);
    }, []);

    const dismiss = () => {
        markReceived();
        setPhase(prefersReducedMotion() ? "gone" : "leaving");
    };

    const onShipAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
        if (phase === "leaving" && event.target === event.currentTarget) {
            setPhase("gone");
        }
    };

    if (phase === "waiting" || phase === "gone") {
        return null;
    }

    return (
        <div className={styles.transmission} data-phase={phase}>
            <div className={styles.ship} onAnimationEnd={onShipAnimationEnd}>
                <Ufo />
            </div>
            <span className={styles.beam} aria-hidden="true" />
            <section
                className={styles.card}
                role="dialog"
                aria-labelledby={`${id}-title`}
                aria-describedby={`${id}-message`}
            >
                <h2 id={`${id}-title`} className={styles.title}>
                    {title}
                </h2>
                <p id={`${id}-message`} className={styles.message}>
                    {message}
                </p>
                <div className={styles.actions}>
                    <Button onClick={dismiss}>{acceptLabel}</Button>
                    {link && (
                        <Link href={link.href} className={styles.link} onClick={dismiss}>
                            {link.label}
                        </Link>
                    )}
                </div>
            </section>
        </div>
    );
};
