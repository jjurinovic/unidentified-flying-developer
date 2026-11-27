import { ConsoleGreeting } from "@ufd/ui/features/console-greeting/ConsoleGreeting";
import { Transmission } from "@ufd/ui/features/transmission/Transmission";
import { Footer } from "@ufd/ui/layout/footer/Footer";
import { Header } from "@ufd/ui/layout/header/Header";
import type { Metadata } from "next";
import { Suspense } from "react";
import { preconnect } from "react-dom";
import { isPreview } from "@/contentful/shared/preview";
import { contentfulConfig } from "@/contentful/shared/config";
import { CONTENTFUL_IMAGES_HOST } from "@/contentful/shared/image-loader";
import { getSiteSettings } from "@/contentful/site-settings/fetch";
import { Fleet } from "@/fleet/Fleet";
import { LivePreview } from "@/live-preview/LivePreview";
import { DISCLAIMER } from "@/lib/disclaimer";
import { PRIVACY_NOTE } from "@/lib/privacy";
import { CONTACT_PATH, pagePath } from "@/lib/routes";
import { siteUrl } from "@/lib/site";
import { SOURCE_URL } from "@/lib/source";
import "./globals.scss";

export const generateMetadata = async (): Promise<Metadata> => {
    const { metadata } = await getSiteSettings();
    return {
        metadataBase: new URL(siteUrl()),
        ...metadata,
        other: { disclaimer: DISCLAIMER },
    };
};

const Preview = async () => {
    const preview = await isPreview();

    if (!preview) {
        return null;
    }

    return (
        <LivePreview space={contentfulConfig.spaceId} environment={contentfulConfig.environment} />
    );
};

const RootLayout = async ({ children, modal }: LayoutProps<"/">) => {
    const { header, footer } = await getSiteSettings();
    preconnect(`https://${CONTENTFUL_IMAGES_HOST}`);

    return (
        <html lang="en">
            <body>
                <Suspense>
                    <Preview />
                </Suspense>
                <Header {...header} />
                {children}
                {modal}
                <Footer
                    {...footer}
                    disclaimer={DISCLAIMER}
                    privacy={PRIVACY_NOTE}
                    source={SOURCE_URL}
                />
                <Fleet />
                <Transmission
                    title="Incoming transmission"
                    message="Everything on this site is fiction. Texts and images are AI-generated, and any resemblance to real developers, living or deployed, is purely coincidental."
                    acceptLabel="Roger that"
                    link={{ label: "Wait, what?", href: pagePath("about") }}
                />
                <ConsoleGreeting siteName={header.siteName} reportHref={CONTACT_PATH} />
            </body>
        </html>
    );
};

export default RootLayout;
