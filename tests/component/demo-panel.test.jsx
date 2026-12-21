import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import DemoPanel from "@/components/demo/DemoPanel/DemoPanel";
import statuses from "@/data/statuses.json";

describe("DemoPanel", () => {
  it("отделяет панель проверяющего и переключает этап и оплату независимо", async () => {
    const user = userEvent.setup();
    const onProcessingStageChange = vi.fn();
    const onPaymentStatusChange = vi.fn();

    render(
      <DemoPanel
        processingStages={statuses.processingStages}
        paymentStatuses={statuses.paymentStatuses}
        processingStage="matching_suppliers"
        paymentStatus="invoice_not_issued"
        onProcessingStageChange={onProcessingStageChange}
        onPaymentStatusChange={onPaymentStatusChange}
      />,
    );

    expect(screen.getByText("Демонстрационный инструмент")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Панель проверяющего" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("radio", { name: "Ожидает оплаты" }));
    expect(onPaymentStatusChange).toHaveBeenCalledWith("awaiting_payment");
    expect(onProcessingStageChange).not.toHaveBeenCalled();

    await user.click(
      screen.getByRole("radio", { name: "Коммерческое предложение подготовлено" }),
    );
    expect(onProcessingStageChange).toHaveBeenCalledWith("offer_ready");
    expect(onPaymentStatusChange).toHaveBeenCalledTimes(1);
  });
});
