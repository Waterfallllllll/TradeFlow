"use client";

import { useMemo, useState } from "react";
import Header from "@/components/layout/Header/Header";
import RequestSummary from "@/components/request/RequestSummary/RequestSummary";
import Requisites from "@/components/request/Requisites/Requisites";
import ItemList from "@/components/items/ItemList/ItemList";
import OfferTotal from "@/components/totals/OfferTotal/OfferTotal";
import InvoicePanel from "@/components/invoice/InvoicePanel/InvoicePanel";
import ProcessingProgress from "@/components/status/ProcessingProgress/ProcessingProgress";
import DemoPanel from "@/components/demo/DemoPanel/DemoPanel";
import { getRequestView } from "@/lib/getRequestView";
import styles from "./RequestWorkspace.module.scss";

export default function RequestWorkspace({ request, statuses }) {
  const [processingStage, setProcessingStage] = useState(request.processingStage);
  const [paymentStatus, setPaymentStatus] = useState(request.paymentStatus);
  const view = useMemo(
    () =>
      getRequestView({
        request,
        statuses,
        processingStage,
        paymentStatus,
      }),
    [request, statuses, processingStage, paymentStatus],
  );

  return (
    <div className={styles.shell}>
      <Header />
      <main className={styles.main}>
        <RequestSummary
          number={view.number}
          receivedAtLabel={view.receivedAtLabel}
          stageTitle={view.stageTitle}
          matchedCountLabel={view.matchedCountLabel}
          preliminaryTotalLabel={view.preliminaryTotalLabel}
          isPreliminary={view.isPreliminary}
          isDemo={view.isDemo}
        />
        <Requisites buyer={view.buyer} payer={view.payer} />
        <div className={styles.statusCluster}>
          <ProcessingProgress progress={view.progress} />
          <div className={styles.statusSide}>
            <InvoicePanel invoice={view.invoice} payment={view.payment} />
            <DemoPanel
              processingStages={statuses.processingStages}
              paymentStatuses={statuses.paymentStatuses}
              processingStage={processingStage}
              paymentStatus={paymentStatus}
              onProcessingStageChange={setProcessingStage}
              onPaymentStatusChange={setPaymentStatus}
            />
          </div>
        </div>
        <ItemList items={view.items} />
        <OfferTotal
          totalLabel={view.preliminaryTotalLabel}
          matchedCountLabel={view.matchedCountLabel}
          pendingCountLabel={view.pendingCountLabel}
          isPreliminary={view.isPreliminary}
        />
      </main>
    </div>
  );
}
