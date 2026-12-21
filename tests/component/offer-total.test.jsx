import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import OfferTotal from "@/components/totals/OfferTotal/OfferTotal";
import { formatMoney } from "@/lib/format";

const preliminaryTotalLabel = formatMoney(131786);

describe("OfferTotal", () => {
  it("показывает предварительную сумму и число позиций в подборе", () => {
    render(
      <OfferTotal
        totalLabel={preliminaryTotalLabel}
        matchedCountLabel="9 из 10 позиций"
        pendingCountLabel="1 позиция в подборе"
        isPreliminary
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Предварительный итог" }),
    ).toBeInTheDocument();
    expect(screen.getByText("9 из 10 позиций")).toBeInTheDocument();
    expect(screen.getByText("1 позиция в подборе")).toBeInTheDocument();
    expect(screen.getByText(/131\s786\s₽/)).toBeInTheDocument();
    expect(
      screen.getByText(/Итог предварительный, потому что одна позиция ещё не обработана/),
    ).toBeInTheDocument();
  });
});
