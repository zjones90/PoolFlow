import { stageUpdates } from "@/data/stage-updates";
import { StageDetail } from "@/components/stage-detail";

export default function StagePage({ params }: { params: { projectId: string } }) {
  const updates = stageUpdates[params.projectId] ?? [];
  return <StageDetail updates={updates} />;
}
