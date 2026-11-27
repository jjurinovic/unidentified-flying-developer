import { PageMission } from "@/components/page-mission/PageMission";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMission, getNextMission } from "@/contentful/mission/fetch";
import { withSiteMetadata } from "@/lib/metadata";
import { markdownPath, MISSIONS_PATH, missionPath } from "@/lib/routes";
import { missionParams } from "@/lib/static-params";

export const generateStaticParams = missionParams;

export const generateMetadata = async ({
    params,
}: PageProps<"/missions/[slug]">): Promise<Metadata> => {
    const { slug } = await params;
    const mission = await getMission(slug);

    if (!mission) {
        return {};
    }

    return withSiteMetadata({
        ...mission.metadata,
        alternates: { types: { "text/markdown": markdownPath(missionPath(slug)) } },
    });
};

const MissionPage = async ({ params }: PageProps<"/missions/[slug]">) => {
    const { slug } = await params;
    const [mission, next] = await Promise.all([getMission(slug), getNextMission(slug)]);

    if (!mission) {
        notFound();
    }

    return <PageMission {...mission.content} backHref={MISSIONS_PATH} next={next} />;
};

export default MissionPage;
