"use client";

import { useEffect } from "react";
import { PageError } from "@/components/page-error/PageError";

interface ErrorPageProps {
    error: unknown;
    retry: () => void;
}

const ErrorPage = ({ error, retry }: ErrorPageProps) => {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return <PageError onRetry={retry} />;
};

export default ErrorPage;
