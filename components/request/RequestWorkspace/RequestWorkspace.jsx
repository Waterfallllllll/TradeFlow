"use client";

import { useState } from "react";
import Header from "@/components/layout/Header/Header";
import RequestSummary from "@/components/request/RequestSummary/RequestSummary";
import Requisites from "@/components/request/Requisites/Requisites";
import ItemList from "@/components/items/ItemList/ItemList";
import OfferTotal from "@/components/totals/OfferTotal/OfferTotal";
import InvoicePanel from "@/components/invoice/InvoicePanel/InvoicePanel";
import ProcessingProgress from "@/components/status/ProcessingProgress/ProcessingProgress";
import PaymentStatus from "@/components/status/PaymentStatus/PaymentStatus";
import DemoPanel from "@/components/demo/DemoPanel/DemoPanel";
import { calculateRequestTotals } from "@/lib/calculations";
import {
  formatDate,
  formatMatchedCount,
  formatMoney,
  formatPendingCount,
} from "@/lib/format";
import { getProcessingStage } from "@/lib/getStatuses";
import { getInvoiceView } from "@/lib/invoice";
import { getItemRows } from "@/lib/items";
import { getPaymentStatusView } from "@/lib/payment";
import { getProcessingProgress } from "@/lib/processing";
import styles from "./RequestWorkspace.module.scss";

export default function RequestWorkspace({ request, statuses }) {
  const [processingStage, setProcessingStage] = useState(request.processingStage);
  const [paymentStatus, setPaymentStatus] = useState(request.paymentStatus);
  const totals = calculateRequestTotals(request.items);
  const stage = getProcessingStage(statuses, processingStage);
  const progress = getProcessingProgress(
    statuses.processingStages,
    processingStage,
  );
  const payment = getPaymentStatusView(statuses.paymentStatuses, paymentStatus);
  const invoice = getInvoiceView(request.invoice, paymentStatus);
  const itemRows = getItemRows(request.items);

  return (
    <div className={styles.shell}>
      <Header />
      <main className={styles.main}>
        <RequestSummary
          number={request.number}
          receivedAtLabel={formatDate(request.receivedAt)}
          stageTitle={stage?.title ?? "Этап уточняется"}
          matchedCountLabel={formatMatchedCount(
            totals.matchedCount,
            totals.totalCount,
          )}
          preliminaryTotalLabel={formatMoney(totals.preliminaryTotal)}
          isPreliminary={totals.isPreliminary}
          isDemo={Boolean(request.isDemo)}
        />
        <Requisites buyer={request.buyer} payer={request.payer} />
        <ProcessingProgress progress={progress} />
        <ItemList items={itemRows} />
        <OfferTotal
          totalLabel={formatMoney(totals.preliminaryTotal)}
          matchedCountLabel={formatMatchedCount(
            totals.matchedCount,
            totals.totalCount,
          )}
          pendingCountLabel={formatPendingCount(totals.pendingCount)}
          isPreliminary={totals.isPreliminary}
        />
        <InvoicePanel invoice={invoice} />
        <PaymentStatus payment={payment} />
        <DemoPanel
          processingStages={statuses.processingStages}
          paymentStatuses={statuses.paymentStatuses}
          processingStage={processingStage}
          paymentStatus={paymentStatus}
          onProcessingStageChange={setProcessingStage}
          onPaymentStatusChange={setPaymentStatus}
        />
      </main>
    </div>
  );
}
