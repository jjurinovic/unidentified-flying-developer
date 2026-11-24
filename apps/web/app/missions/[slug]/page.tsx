import { PageMission } from "@/components/page-mission/PageMission";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMission } from "@/contentful/mission/fetch";
import { markdownPath, MISSIONS_PATH, missionPath } from "@/lib/routes";
import { missionParams } from "@/lib/static-params";

export const instant = false;

export const generateStaticParams = missionParams;

export const generateMetadata = async ({
    params,
}: PageProps<"/missions/[slug]">): Promise<Metadata> => {
    const { slug } = await params;
    const mission = await getMission(slug);

    if (!mission) {
        return {};
    }

    return {
        ...mission.metadata,
        alternates: { types: { "text/markdown": markdownPath(missionPath(slug)) } },
    };
};

const MissionPage = async ({ params }: PageProps<"/missions/[slug]">) => {
    const { slug } = await params;
    const mission = await getMission(slug);

    if (!mission) {
        notFound();
    }

    return <PageMission {...mission.content} backHref={MISSIONS_PATH} />;
};

export default MissionPage;
