import type { ProcessStage } from "../../content/types";
import { StageCard } from "./StageCard";

export function StepTimeline({ stages }: { stages: ProcessStage[] }) {
  return (
    <div
      data-reveal-group="soft"
      className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4"
    >
      {stages.map((stage) => (
        <StageCard key={stage.id} stage={stage} />
      ))}
    </div>
  );
}
