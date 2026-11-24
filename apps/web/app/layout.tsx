import { ConsoleGreeting } from "@ufd/ui/features/console-greeting/ConsoleGreeting";
import { PreviewBanner } from "@ufd/ui/layout/preview-banner/PreviewBanner";
import { Footer } from "@ufd/ui/layout/footer/Footer";
import { Header } from "@ufd/ui/layout/header/Header";
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { isPreview } from "@/contentful/shared/preview";
import { contentfulConfig } from "@/contentful/shared/config";
import { exitPreview } from "@/contentful/shared/preview-actions";
import { getSiteSettings } from "@/contentful/site-settings/fetch";
import { Fleet } from "@/fleet/Fleet";
import { LivePreview } from "@/live-preview/LivePreview";
import { CONTACT_PATH } from "@/lib/routes";
import { siteUrl } from "@/lib/site";
import "./globals.scss";

export const generateMetadata = async (): Promise<Metadata> => {
    const { metadata } = await getSiteSettings();
    return { metadataBase: new URL(siteUrl()), ...metadata };
};

const Preview = async () => {
    const preview = await isPreview();

    if (!preview) {
        return null;
    }

    return (
        <>
            <PreviewBanner exitAction={exitPreview} />
            <LivePreview
                space={contentfulConfig.spaceId}
                environment={contentfulConfig.environment}
            />
        </>
    );
};

const RootLayout = async ({ children }: { children: ReactNode }) => {
    const { header, footer } = await getSiteSettings();

    return (
        <html lang="en">
            <body>
                <Suspense>
                    <Preview />
                </Suspense>
                <Header {...header} />
                {children}
                <Footer {...footer} />
                <Fleet />
                <ConsoleGreeting siteName={header.siteName} reportHref={CONTACT_PATH} />
            </body>
        </html>
    );
};

export default RootLayout;
