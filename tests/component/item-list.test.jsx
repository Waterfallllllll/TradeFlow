import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ItemList from "@/components/items/ItemList/ItemList";
import request from "@/data/request.json";
import { getItemRows } from "@/lib/items";

describe("ItemList", () => {
  it("показывает связку «Запрошено» и «Предлагаем» и ожидающую позицию без нулевой цены", () => {
    render(<ItemList items={getItemRows(request.items)} />);

    expect(screen.getAllByText("Запрошено").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Предлагаем").length).toBeGreaterThan(0);
    expect(
      screen.getAllByText("Кабель ВВГнг 3х2,5 мм², бухта 100 м").length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByText("Кабель-канал 40х25 мм").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Ищем предложение поставщика").length).toBeGreaterThan(
      0,
    );
    expect(screen.getAllByText("Подбор продолжается").length).toBeGreaterThan(0);
    expect(screen.queryByText("0 ₽")).not.toBeInTheDocument();
  });
});
