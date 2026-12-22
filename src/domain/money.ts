const formatter = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

/** 22900 → "$ 22.900" */
export const formatCOP = (value: number) => formatter.format(value).replace(/\u00a0/g, " ");
