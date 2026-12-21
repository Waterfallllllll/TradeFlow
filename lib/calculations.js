function isMatchedItem(item) {
  return item?.status === "matched" && typeof item.unitPrice === "number";
}

export function calculateLineTotal(item) {
  if (!isMatchedItem(item) || typeof item.quantity !== "number") {
    return null;
  }

  return item.quantity * item.unitPrice;
}

export function calculateRequestTotals(items = []) {
  const matchedItems = items.filter(isMatchedItem);
  const pendingCount = items.filter((item) => item?.status === "pending").length;
  const preliminaryTotal = matchedItems.reduce((sum, item) => {
    const lineTotal = calculateLineTotal(item);
    return sum + (lineTotal ?? 0);
  }, 0);

  return {
    matchedCount: matchedItems.length,
    pendingCount,
    totalCount: items.length,
    preliminaryTotal,
    isPreliminary: pendingCount > 0,
  };
}
