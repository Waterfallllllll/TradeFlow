const moneyFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

const dateFormatter = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatMoney(amount) {
  return moneyFormatter.format(amount);
}

export function formatDate(isoDate) {
  if (!isoDate) {
    return "";
  }

  const [year, month, day] = isoDate.split("-").map(Number);

  if (!year || !month || !day) {
    return "";
  }

  return dateFormatter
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

export function formatPendingCount(pendingCount) {
  if (!pendingCount) {
    return "Нет позиций в подборе";
  }

  const mod10 = pendingCount % 10;
  const mod100 = pendingCount % 100;
  let word = "позиций";

  if (mod10 === 1 && mod100 !== 11) {
    word = "позиция";
  } else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    word = "позиции";
  }

  return `${pendingCount} ${word} в подборе`;
}
