export const PROCESSING_STATE_LABELS = {
  done: "Выполнен",
  current: "Текущий",
  pending: "Ожидающий",
};

function getStageState(index, currentIndex) {
  if (currentIndex < 0) {
    return "pending";
  }

  if (index < currentIndex) {
    return "done";
  }

  if (index === currentIndex) {
    return "current";
  }

  return "pending";
}

export function getProcessingProgress(stages = [], currentStageId) {
  const list = Array.isArray(stages) ? stages : [];
  const currentIndex = list.findIndex((stage) => stage?.id === currentStageId);
  const currentStage = currentIndex >= 0 ? list[currentIndex] : null;
  const nextStage =
    currentIndex >= 0 && currentIndex < list.length - 1
      ? list[currentIndex + 1]
      : null;

  const steps = list.map((stage, index) => {
    const state = getStageState(index, currentIndex);
    const followingStage = index < list.length - 1 ? list[index + 1] : null;

    return {
      id: stage.id,
      title: stage.title,
      description: stage.description ?? "",
      currentSummary: stage.currentSummary ?? stage.description ?? "",
      buyerAction: stage.buyerAction ?? "",
      state,
      stateLabel: PROCESSING_STATE_LABELS[state],
      nextStageTitle: followingStage?.title ?? null,
    };
  });

  return {
    steps,
    currentStage,
    nextStageTitle: nextStage?.title ?? null,
    isComplete: currentStage?.id === "completed",
    hasCurrentStage: Boolean(currentStage),
  };
}
