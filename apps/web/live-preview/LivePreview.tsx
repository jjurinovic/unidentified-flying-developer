"use client";

import { useEffect } from "react";

interface LivePreviewProps {
    space: string;
    environment: string;
}

export const LivePreview = ({ space, environment }: LivePreviewProps) => {
    useEffect(() => {
        void import("@contentful/live-preview").then(({ ContentfulLivePreview }) =>
            ContentfulLivePreview.init({
                locale: "en-US",
                space,
                environment,
                enableInspectorMode: true,
                enableLiveUpdates: false,
            }),
        );
    }, [space, environment]);

    return null;
};
