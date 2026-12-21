import statuses from "@/data/statuses.json";

export async function getStatuses() {
  return structuredClone(statuses);
}

export function getProcessingStage(statuses, stageId) {
  const stages = Array.isArray(statuses?.processingStages)
    ? statuses.processingStages
    : [];

  return stages.find((stage) => stage?.id === stageId) ?? null;
}
