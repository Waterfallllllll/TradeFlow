import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getProcessingProgress } from "./processing.js";

const stages = [
  {
    id: "received",
    title: "Заявка получена",
    description: "Заявка поступила в кабинет.",
    currentSummary: "Заявка получена и ожидает проверки.",
    buyerAction: "От вас сейчас ничего не требуется.",
  },
  {
    id: "reviewing",
    title: "Проверяем заявку",
    description: "Проверяем состав заявки.",
    currentSummary: "Сейчас проверяем заявку.",
    buyerAction: "От вас сейчас ничего не требуется.",
  },
  {
    id: "matching_suppliers",
    title: "Подбираем товары у поставщиков",
    description: "Подбираем товары у поставщиков.",
    currentSummary: "Подбираем оставшуюся позицию у поставщиков.",
    buyerAction: "От вас сейчас ничего не требуется.",
  },
  {
    id: "offer_ready",
    title: "Коммерческое предложение подготовлено",
    description: "Коммерческое предложение подготовлено.",
    currentSummary: "Коммерческое предложение подготовлено.",
    buyerAction: "Просмотрите состав предложения.",
  },
  {
    id: "completed",
    title: "Обработка заявки завершена",
    description: "Обработка заявки завершена.",
    currentSummary: "Обработка заявки завершена.",
    buyerAction: "Дополнительных действий не требуется.",
  },
];

describe("getProcessingProgress", () => {
  it("для учебного этапа помечает предыдущие шаги выполненными, текущий текущим и следующие ожидающими", () => {
    const progress = getProcessingProgress(stages, "matching_suppliers");

    assert.deepEqual(
      progress.steps.map((step) => step.state),
      ["done", "done", "current", "pending", "pending"],
    );
    assert.equal(progress.currentStage?.id, "matching_suppliers");
    assert.equal(progress.nextStageTitle, "Коммерческое предложение подготовлено");
    assert.equal(progress.hasCurrentStage, true);
    assert.equal(progress.isComplete, false);
  });

  it("на первом этапе оставляет остальные шаги ожидающими", () => {
    const progress = getProcessingProgress(stages, "received");

    assert.deepEqual(
      progress.steps.map((step) => step.state),
      ["current", "pending", "pending", "pending", "pending"],
    );
    assert.equal(progress.nextStageTitle, "Проверяем заявку");
  });

  it("на завершённом этапе не указывает следующий этап", () => {
    const progress = getProcessingProgress(stages, "completed");

    assert.deepEqual(
      progress.steps.map((step) => step.state),
      ["done", "done", "done", "done", "current"],
    );
    assert.equal(progress.nextStageTitle, null);
    assert.equal(progress.isComplete, true);
    assert.equal(progress.steps.at(-1)?.nextStageTitle, null);
  });

  it("при неизвестном этапе оставляет все шаги ожидающими", () => {
    const progress = getProcessingProgress(stages, "unknown");

    assert.deepEqual(
      progress.steps.map((step) => step.state),
      ["pending", "pending", "pending", "pending", "pending"],
    );
    assert.equal(progress.hasCurrentStage, false);
    assert.equal(progress.currentStage, null);
  });
});
