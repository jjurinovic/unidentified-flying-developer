"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    useEffect,
    useId,
    useRef,
    useState,
    type CSSProperties,
    type MouseEvent,
    type ReactNode,
} from "react";
import { isActivePath, type NavigationItem } from "../../../../utils/navigation";
import styles from "./MobileNavigation.module.scss";

const DESKTOP_QUERY = "(min-width: 768px)";

interface MobileNavigationProps {
    brand: ReactNode;
    navigation: NavigationItem[];
}

export const MobileNavigation = ({ brand, navigation }: MobileNavigationProps) => {
    const id = useId();
    const pathname = usePathname() ?? "";
    const dialog = useRef<HTMLDialogElement>(null);
    const [open, setOpen] = useState(false);

    const openMenu = () => {
        dialog.current?.showModal();
        dialog.current?.focus();
        setOpen(true);
    };

    const closeMenu = () => dialog.current?.close();

    const closeOnLinkClick = (event: MouseEvent<HTMLDialogElement>) => {
        if (event.target instanceof Element && event.target.closest("a")) {
            closeMenu();
        }
    };

    useEffect(() => {
        const desktop = window.matchMedia(DESKTOP_QUERY);
        const closeOnDesktop = () => {
            if (desktop.matches) {
                dialog.current?.close();
            }
        };

        desktop.addEventListener("change", closeOnDesktop);
        return () => desktop.removeEventListener("change", closeOnDesktop);
    }, []);

    return (
        <div className={styles.mobileNavigation}>
            <button
                type="button"
                className={styles.toggle}
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls={id}
                onClick={openMenu}
            >
                <span className={styles.icon} aria-hidden="true" />
                <span className={styles.visuallyHidden}>Open menu</span>
            </button>

            <dialog
                ref={dialog}
                id={id}
                className={styles.menu}
                tabIndex={-1}
                aria-label="Menu"
                onClick={closeOnLinkClick}
                onClose={() => setOpen(false)}
            >
                <div className={styles.top}>
                    {brand}
                    <button type="button" className={styles.toggle} onClick={closeMenu}>
                        <span className={`${styles.icon} ${styles.close}`} aria-hidden="true" />
                        <span className={styles.visuallyHidden}>Close menu</span>
                    </button>
                </div>

                <nav aria-label="Main">
                    <ol className={styles.links}>
                        {navigation.map((item, index) => (
                            <li key={item.href} style={{ "--index": index } as CSSProperties}>
                                <Link
                                    href={item.href}
                                    className={styles.link}
                                    aria-current={
                                        isActivePath(pathname, item.href) ? "page" : undefined
                                    }
                                >
                                    <span className={styles.number} aria-hidden="true">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ol>
                </nav>

                <p className={styles.signal} aria-hidden="true">
                    Signal lost? Try the home planet.
                </p>
            </dialog>
        </div>
    );
};
