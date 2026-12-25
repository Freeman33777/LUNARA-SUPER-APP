export const COD_PLATFORM_COMMISSION = 2;

export interface CodAmounts {
  total: number;
  riderFee: number;
  foodAmount: number;
  commission: number;
  sellerPayout: number;
}

export const roundMoney = (value: number) =>
  Math.round((value + Number.EPSILON) * 100) / 100;

export function getCodAmounts(total: number, riderFee: number): CodAmounts {
  const safeTotal = Math.max(0, total);
  const fee = Math.min(Math.max(0, riderFee), safeTotal);
  const foodAmount = roundMoney(safeTotal - fee);
  const commission = Math.min(COD_PLATFORM_COMMISSION, foodAmount);
  return {
    total: safeTotal,
    riderFee: fee,
    foodAmount,
    commission,
    sellerPayout: Math.max(0, roundMoney(foodAmount - commission)),
  };
}

/** Compact display used in settlement sentences, e.g. GH₵37 or GH₵30.20. */
export function formatGhs(value: number) {
  const rounded = roundMoney(value);
  const abs = Math.abs(rounded);
  const text = Number.isInteger(abs) ? abs.toFixed(0) : abs.toFixed(2);
  return `${rounded < 0 ? '-' : ''}GH₵${text}`;
}
