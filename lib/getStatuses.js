import statuses from "@/data/statuses.json";

export async function getStatuses() {
  return statuses;
}

export function getProcessingStage(statuses, stageId) {
  return statuses.processingStages.find((stage) => stage.id === stageId) ?? null;
}
