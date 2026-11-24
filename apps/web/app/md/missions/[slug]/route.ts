import { getMission } from "@/contentful/mission/fetch";
import { missionToMarkdown } from "@/contentful/mission/normalize";
import { markdownNotFound, markdownResponse } from "@/lib/markdown-response";
import { missionParams } from "@/lib/static-params";

export const generateStaticParams = missionParams;

export const GET = async (_request: Request, { params }: RouteContext<"/md/missions/[slug]">) => {
    const { slug } = await params;
    const mission = await getMission(slug);

    if (!mission) {
        return markdownNotFound();
    }

    return markdownResponse(missionToMarkdown(mission.content));
};
