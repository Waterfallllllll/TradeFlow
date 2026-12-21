import { calculateRequestTotals } from "./calculations.js";
import {
  formatDate,
  formatMatchedCount,
  formatMoney,
  formatPendingCount,
} from "./format.js";
import { getInvoiceView } from "./invoice.js";
import { getItemRows } from "./items.js";
import { getPaymentStatusView } from "./payment.js";
import { getProcessingProgress } from "./processing.js";

let itemsViewCache = {
  source: null,
  rows: null,
  totals: null,
};

function getItemsView(items) {
  if (itemsViewCache.source === items) {
    return itemsViewCache;
  }

  itemsViewCache = {
    source: items,
    rows: getItemRows(items),
    totals: calculateRequestTotals(items),
  };

  return itemsViewCache;
}

export function getRequestView({
  request,
  statuses,
  processingStage,
  paymentStatus,
} = {}) {
  const items = Array.isArray(request?.items) ? request.items : [];
  const stageCatalog = statuses ?? { processingStages: [], paymentStatuses: [] };
  const stageId = processingStage ?? request?.processingStage;
  const paymentId = paymentStatus ?? request?.paymentStatus;
  const itemsView = getItemsView(items);
  const totals = itemsView.totals;
  const stage =
    (stageCatalog.processingStages ?? []).find((item) => item?.id === stageId) ??
    null;

  return {
    number: request?.number ?? "",
    receivedAtLabel: formatDate(request?.receivedAt),
    stageTitle: stage?.title ?? "Этап уточняется",
    matchedCountLabel: formatMatchedCount(
      totals.matchedCount,
      totals.totalCount,
    ),
    preliminaryTotalLabel: formatMoney(totals.preliminaryTotal),
    pendingCountLabel: formatPendingCount(totals.pendingCount),
    isPreliminary: totals.isPreliminary,
    isDemo: Boolean(request?.isDemo),
    buyer: request?.buyer ?? null,
    payer: request?.payer ?? null,
    progress: getProcessingProgress(stageCatalog.processingStages, stageId),
    items: itemsView.rows,
    invoice: getInvoiceView(request?.invoice, paymentId),
    payment: getPaymentStatusView(stageCatalog.paymentStatuses, paymentId),
    totals,
  };
}
