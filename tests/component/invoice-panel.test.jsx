import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import InvoicePanel from "@/components/invoice/InvoicePanel/InvoicePanel";
import { getInvoiceView } from "@/lib/invoice";
import { getPaymentStatusView } from "@/lib/payment";
import request from "@/data/request.json";
import statuses from "@/data/statuses.json";

describe("InvoicePanel", () => {
  it("показывает причину, если счёт ещё нельзя скачать", () => {
    render(
      <InvoicePanel
        invoice={getInvoiceView(request.invoice, "invoice_not_issued")}
        payment={getPaymentStatusView(
          statuses.paymentStatuses,
          "invoice_not_issued",
        )}
      />,
    );

    expect(screen.getByText("Счёт не выставлен")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Скачать счёт" })).toBeDisabled();
    expect(
      screen.getByText(
        "Счёт появится, когда коммерческое предложение будет подготовлено.",
      ),
    ).toBeInTheDocument();
  });

  it("отдаёт настоящую ссылку скачивания PDF", () => {
    render(
      <InvoicePanel
        invoice={getInvoiceView(request.invoice, "awaiting_payment")}
        payment={getPaymentStatusView(
          statuses.paymentStatuses,
          "awaiting_payment",
        )}
      />,
    );

    const downloadLink = screen.getByRole("link", { name: "Скачать счёт" });

    expect(screen.getByText("Ожидает оплаты")).toBeInTheDocument();
    expect(downloadLink).toHaveAttribute("href", "/invoices/invoice.pdf");
    expect(downloadLink).toHaveAttribute("download", "invoice.pdf");
  });
});
