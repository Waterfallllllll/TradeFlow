import { calculateLineTotal } from "./calculations.js";
import { formatMoney, formatQuantity, formatShipBy } from "./format.js";

const PENDING_OFFER_LABEL = "Ищем предложение поставщика";
const PENDING_PRICE_LABEL = "Подбор продолжается";

function isPendingItem(item) {
  return item?.status === "pending" || calculateLineTotal(item) === null;
}

export function getItemRows(items = []) {
  const list = Array.isArray(items) ? items : [];

  return list.map((item, index) => {
    const pending = isPendingItem(item);
    const lineTotal = calculateLineTotal(item);

    return {
      id: item?.id ?? `item-${index + 1}`,
      requestedName: item?.requestedName?.trim() || "Наименование не указано",
      offeredName: pending
        ? PENDING_OFFER_LABEL
        : item?.offeredName?.trim() || "Предложение не указано",
      quantityLabel: formatQuantity(item?.quantity, item?.unit),
      unitPriceLabel: pending ? PENDING_PRICE_LABEL : formatMoney(item.unitPrice),
      lineTotalLabel: pending ? PENDING_PRICE_LABEL : formatMoney(lineTotal),
      shipByLabel: formatShipBy(item?.shipBy),
      pendingStatus: pending ? PENDING_PRICE_LABEL : null,
      isPending: pending,
    };
  });
}
