import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import RequestSummary from "@/components/request/RequestSummary/RequestSummary";
import { formatMoney } from "@/lib/format";

describe("RequestSummary", () => {
  it("показывает номер, дату, этап, число позиций и предварительную сумму", () => {
    render(
      <RequestSummary
        number="ЗК-2026-0148"
        receivedAtLabel="21 декабря 2026"
        stageTitle="Подбираем товары у поставщиков"
        matchedCountLabel="9 из 10 позиций"
        preliminaryTotalLabel={formatMoney(131786)}
        isPreliminary
        isDemo
      />,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "ЗК-2026-0148" }),
    ).toBeInTheDocument();
    expect(screen.getByText("21 декабря 2026")).toBeInTheDocument();
    expect(screen.getByText("Подбираем товары у поставщиков")).toBeInTheDocument();
    expect(screen.getByText("9 из 10 позиций")).toBeInTheDocument();
    expect(screen.getByText(/131\s786\s₽/)).toBeInTheDocument();
    expect(screen.getByText("Демонстрационные данные")).toBeInTheDocument();
  });
});
