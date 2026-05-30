export function scoreTone(score: number) {
  if (score >= 85) {
    return "emerald";
  }

  if (score >= 70) {
    return "sky";
  }

  if (score >= 55) {
    return "amber";
  }

  return "red";
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    currency: "USD",
    maximumFractionDigits: 2,
    style: "currency",
  }).format(value);
}
