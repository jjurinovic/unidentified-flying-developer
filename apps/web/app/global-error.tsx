"use client";

import { useEffect } from "react";
import { PageError } from "@/components/page-error/PageError";
import "./globals.scss";

interface GlobalErrorPageProps {
    error: unknown;
    retry: () => void;
}

const GlobalErrorPage = ({ error, retry }: GlobalErrorPageProps) => {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <html lang="en">
            <body>
                <title>Signal lost</title>
                <PageError onRetry={retry} />
            </body>
        </html>
    );
};

export default GlobalErrorPage;
