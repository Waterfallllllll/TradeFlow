const DETAIL_LABELS = {
  kpp: "КПП",
  ogrn: "ОГРН",
  legalAddress: "Юридический адрес",
};

export function areSameParty(buyer, payer) {
  if (!buyer || !payer) {
    return false;
  }

  const buyerInn = normalizePartyValue(buyer.inn);
  const payerInn = normalizePartyValue(payer.inn);

  if (buyerInn && payerInn) {
    return buyerInn === payerInn;
  }

  const buyerName = normalizePartyValue(buyer.name);
  const payerName = normalizePartyValue(payer.name);

  return Boolean(buyerName && payerName && buyerName === payerName);
}

export function getPartyDetailRows(details = {}) {
  return Object.entries(DETAIL_LABELS)
    .map(([key, label]) => {
      const value = details?.[key];

      if (typeof value !== "string" || value.trim() === "") {
        return null;
      }

      return { key, label, value: value.trim() };
    })
    .filter(Boolean);
}

function normalizePartyValue(value) {
  return typeof value === "string" ? value.trim() : "";
}
