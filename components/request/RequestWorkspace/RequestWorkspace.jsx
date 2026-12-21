"use client";

import { useState } from "react";
import Header from "@/components/layout/Header/Header";
import RequestSummary from "@/components/request/RequestSummary/RequestSummary";
import Requisites from "@/components/request/Requisites/Requisites";
import { calculateRequestTotals } from "@/lib/calculations";
import { formatDate, formatMatchedCount, formatMoney } from "@/lib/format";
import { getProcessingStage } from "@/lib/getStatuses";
import styles from "./RequestWorkspace.module.scss";

export default function RequestWorkspace({ request, statuses }) {
  const [processingStage] = useState(request.processingStage);
  const totals = calculateRequestTotals(request.items);
  const stage = getProcessingStage(statuses, processingStage);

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
      </main>
    </div>
  );
}
