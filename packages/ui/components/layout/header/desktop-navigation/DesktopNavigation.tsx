"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";
import { isActivePath, type NavigationItem } from "../../../../utils/navigation";
import styles from "./DesktopNavigation.module.scss";

interface DesktopNavigationProps {
    navigation: NavigationItem[];
}

export const DesktopNavigation = ({ navigation }: DesktopNavigationProps) => {
    const pathname = usePathname() ?? "";
    const navRef = useRef<HTMLElement>(null);
    const indicatorRef = useRef<HTMLSpanElement>(null);

    useLayoutEffect(() => {
        const nav = navRef.current;
        const indicator = indicatorRef.current;

        if (!nav || !indicator) {
            return;
        }

        const place = () => {
            const active = nav.querySelector<HTMLElement>('[aria-current="page"]');

            if (!active) {
                delete nav.dataset.indicator;
                return;
            }

            indicator.style.translate = `${active.offsetLeft}px 0`;
            indicator.style.width = `${active.offsetWidth}px`;
            nav.dataset.indicator ??= "placed";
        };

        place();
        const frame = requestAnimationFrame(() => {
            if (nav.dataset.indicator) {
                nav.dataset.indicator = "animated";
            }
        });
        const observer = new ResizeObserver(place);
        observer.observe(nav);

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, [pathname]);

    return (
        <nav ref={navRef} aria-label="Main" className={styles.desktopNavigation}>
            <span ref={indicatorRef} className={styles.indicator} aria-hidden="true" />
            <ul className={styles.links}>
                {navigation.map((item) => (
                    <li key={item.href}>
                        <Link
                            href={item.href}
                            className={styles.link}
                            aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                        >
                            {item.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
};
