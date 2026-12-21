import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import RequestWorkspace from "@/components/request/RequestWorkspace/RequestWorkspace";
import request from "@/data/request.json";
import statuses from "@/data/statuses.json";

function renderWorkspace() {
  return render(<RequestWorkspace request={request} statuses={statuses} />);
}

describe("RequestWorkspace", () => {
  it("показывает учебную заявку: 9 из 10 позиций, сумму и недоступный счёт", () => {
    renderWorkspace();

    expect(
      screen.getByRole("heading", { level: 1, name: "ЗК-2026-0148" }),
    ).toBeInTheDocument();
    expect(screen.getByText("21 декабря 2026")).toBeInTheDocument();
    expect(screen.getAllByText("Подбираем товары у поставщиков").length).toBeGreaterThan(
      0,
    );
    expect(screen.getAllByText("9 из 10 позиций").length).toBeGreaterThan(0);
    expect(screen.getAllByText(/131\s786\s₽/).length).toBeGreaterThan(0);
    expect(screen.getAllByText("Кабель-канал 40х25 мм").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Ищем предложение поставщика").length).toBeGreaterThan(
      0,
    );
    expect(screen.getByRole("button", { name: "Скачать счёт" })).toBeDisabled();
    expect(
      screen.getByText(
        "Счёт появится, когда коммерческое предложение будет подготовлено.",
      ),
    ).toBeInTheDocument();
  });

  it("переключает оплату и этап обработки независимо", async () => {
    const user = userEvent.setup();
    renderWorkspace();

    await user.click(screen.getByRole("radio", { name: "Ожидает оплаты" }));

    const downloadLink = screen.getByRole("link", { name: "Скачать счёт" });
    expect(downloadLink).toHaveAttribute("href", "/invoices/invoice.pdf");
    expect(downloadLink).toHaveAttribute("download", "invoice.pdf");
    expect(screen.getAllByText("Подбираем товары у поставщиков").length).toBeGreaterThan(
      0,
    );

    await user.click(
      screen.getByRole("radio", { name: "Обработка заявки завершена" }),
    );

    expect(
      screen.getAllByText("Обработка заявки завершена").length,
    ).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: "Скачать счёт" })).toHaveAttribute(
      "href",
      "/invoices/invoice.pdf",
    );
    expect(screen.getByRole("radio", { name: "Ожидает оплаты" })).toBeChecked();
    expect(screen.getAllByText("Ожидает оплаты").length).toBeGreaterThan(1);
  });
});
