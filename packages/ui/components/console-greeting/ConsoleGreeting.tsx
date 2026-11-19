"use client";

import { useEffect } from "react";

const ALIEN = String.raw`
     ●           ●
      \         /
       .-"""""-.
      /         \
     |  [=====]  |
      \    ‿    /
       '._____.'
`;

let greeted = false;

interface ConsoleGreetingProps {
    siteName: string;
    reportHref: string;
}

export const ConsoleGreeting = ({ siteName, reportHref }: ConsoleGreetingProps) => {
    useEffect(() => {
        if (greeted) {
            return;
        }
        greeted = true;

        const css = getComputedStyle(document.documentElement);
        const accent = css.getPropertyValue("--color-accent");
        const muted = css.getPropertyValue("--color-muted");
        const font = css.getPropertyValue("--font-family-mono");
        const report = new URL(reportHref, window.location.origin).href;

        console.log(
            `%c${ALIEN}\n%c${siteName}\n%cLooking under the hood? Frequently sighted in production, never confirmed.\nSpotted something? Report a sighting: ${report}`,
            `color: ${accent}; font-family: ${font}; line-height: 1.2;`,
            `color: ${accent}; font-size: 20px; font-weight: 700; padding: 4px 0;`,
            `color: ${muted}; font-family: ${font}; line-height: 1.6;`,
        );
    }, [siteName, reportHref]);

    return null;
};
