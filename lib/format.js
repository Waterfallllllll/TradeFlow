export function formatMoney(amount) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(isoDate) {
  if (!isoDate) {
    return "";
  }

  const [year, month, day] = isoDate.split("-").map(Number);

  if (!year || !month || !day) {
    return "";
  }

  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })
    .format(new Date(year, month - 1, day))
    .replace(/\s*г\.$/, "");
}

export function formatMatchedCount(matchedCount, totalCount) {
  return `${matchedCount} из ${totalCount} позиций`;
}

export function formatQuantity(quantity, unit) {
  if (typeof quantity !== "number" || !unit) {
    return "Количество уточняется";
  }

  return `${quantity} ${unit}`;
}

export function formatShipBy(isoDate) {
  const formattedDate = formatDate(isoDate);

  if (!formattedDate) {
    return "Срок уточняется";
  }

  return `отгрузка до ${formattedDate}`;
}
