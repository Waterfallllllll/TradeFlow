import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Requisites from "@/components/request/Requisites/Requisites";
import request from "@/data/request.json";

describe("Requisites", () => {
  it("разделяет покупателя и плательщика и раскрывает второстепенные реквизиты", async () => {
    const user = userEvent.setup();

    render(<Requisites buyer={request.buyer} payer={request.payer} />);

    const buyerCard = screen
      .getByText("ООО «Северный контур электромонтажа»")
      .closest("article");
    const payerCard = screen
      .getByText("ООО «Торговый дом Северный контур»")
      .closest("article");

    expect(screen.getByText("Покупатель")).toBeInTheDocument();
    expect(screen.getByText("Плательщик")).toBeInTheDocument();
    expect(within(buyerCard).getByText("ИНН 7814938261")).toBeInTheDocument();
    expect(within(payerCard).getByText("ИНН 7708295749")).toBeInTheDocument();
    expect(buyerCard.querySelector("details")).not.toHaveAttribute("open");

    await user.click(within(buyerCard).getByText("Показать реквизиты"));

    expect(buyerCard.querySelector("details")).toHaveAttribute("open");
    expect(within(buyerCard).getByText("КПП")).toBeInTheDocument();
    expect(within(buyerCard).getByText("781401001")).toBeInTheDocument();
    expect(payerCard.querySelector("details")).not.toHaveAttribute("open");
  });
});
