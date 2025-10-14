import { ProjectStage } from "@/types/project";
import clsx from "classnames";

const stageStyles: Record<ProjectStage, string> = {
  Sales: "bg-slate-100 text-slate-700",
  Design: "bg-indigo-100 text-indigo-700",
  Permit: "bg-amber-100 text-amber-700",
  Build: "bg-emerald-100 text-emerald-700",
  Startup: "bg-sky-100 text-sky-700"
};

export function StageBadge({ stage }: { stage: ProjectStage }) {
  return <span className={clsx("rounded-full px-3 py-1 text-xs font-semibold", stageStyles[stage])}>{stage}</span>;
}
