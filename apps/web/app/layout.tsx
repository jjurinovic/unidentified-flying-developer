import { Container } from "@ufd/ui/container/Container";
import { PreviewBanner } from "@ufd/ui/preview-banner/PreviewBanner";
import { SiteFooter } from "@ufd/ui/site-footer/SiteFooter";
import { SiteHeader } from "@ufd/ui/site-header/SiteHeader";
import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { isPreview } from "@/contentful/shared/preview";
import { exitPreview } from "@/contentful/shared/preview-actions";
import { getSiteSettings } from "@/contentful/site-settings/fetch";
import "./globals.scss";

export const generateMetadata = async (): Promise<Metadata> => {
    const { metadata } = await getSiteSettings();
    return metadata;
};

const Preview = async () =>
    (await isPreview()) ? <PreviewBanner exitAction={exitPreview} /> : null;

const RootLayout = async ({ children }: { children: ReactNode }) => {
    const { header, footer } = await getSiteSettings();

    return (
        <html lang="en">
            <body>
                <Suspense>
                    <Preview />
                </Suspense>
                <Container>
                    <SiteHeader {...header} />
                    <main>{children}</main>
                    <SiteFooter {...footer} />
                </Container>
            </body>
        </html>
    );
};

export default RootLayout;
