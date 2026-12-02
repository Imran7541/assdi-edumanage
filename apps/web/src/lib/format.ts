/**
 * Universal Bengali / English Number & Typography Formatting Utility
 * ASSDI (As-Sunnah Skill Development Institute)
 */

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const EN_DIGITS_MAP: { [key: string]: string } = {
  '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4',
  '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9'
};

/**
 * Convert any string or number to 100% Bengali digits
 */
export function toBnDigits(val: number | string | null | undefined): string {
  if (val === null || val === undefined) return '';
  return String(val).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

/**
 * Convert any string or number to 100% English digits
 */
export function toEnDigits(val: number | string | null | undefined): string {
  if (val === null || val === undefined) return '';
  return String(val).replace(/[০-৯]/g, (d) => EN_DIGITS_MAP[d] || d);
}

/**
 * Format number dynamically based on language state:
 * - When isEn is false (Bangla): produces pure Bengali digits (e.g. 92 -> ৯২)
 * - When isEn is true (English): produces pure English digits (e.g. ৯২ -> 92)
 */
export function formatNum(val: number | string | null | undefined, isEn: boolean): string {
  return isEn ? toEnDigits(val) : toBnDigits(val);
}

/**
 * Format percentage (e.g. 92% -> ৯২% or 92%)
 */
export function formatPercent(val: number | string, isEn: boolean): string {
  return `${formatNum(val, isEn)}%`;
}

/**
 * Format ratio (e.g. 18 / 20 -> ১৮ / ২০ or 18 / 20)
 * Completely eliminates mixed fonts like 18 / ২০!
 */
export function formatRatio(curr: number | string, total: number | string, isEn: boolean): string {
  return `${formatNum(curr, isEn)} / ${formatNum(total, isEn)}`;
}
