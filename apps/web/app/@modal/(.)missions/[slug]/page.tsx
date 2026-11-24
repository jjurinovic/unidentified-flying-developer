import { MissionReport } from "@ufd/ui/blocks/mission-map/mission-report/MissionReport";
import { notFound } from "next/navigation";
import { MissionModal } from "@/components/mission-modal/MissionModal";
import { getMission } from "@/contentful/mission/fetch";
import { missionParams } from "@/lib/static-params";

export const instant = false;

export const generateStaticParams = missionParams;

const MissionModalPage = async ({ params }: PageProps<"/missions/[slug]">) => {
    const { slug } = await params;
    const mission = await getMission(slug);

    if (!mission) {
        notFound();
    }

    const { title, ...report } = mission.content;

    return (
        <MissionModal title={title}>
            <MissionReport {...report} />
        </MissionModal>
    );
};

export default MissionModalPage;
