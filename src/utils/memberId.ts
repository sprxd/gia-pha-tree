import type { VaiTro } from '../types/genealogy';

export interface NewMemberIdDetails {
  doi: number;
  vaiTro: VaiTro | string;
  /** ID của chồng đối với vợ; ID của vợ đối với con rể. */
  spouseId?: string;
}

/**
 * Giữ ID được đề xuất nếu còn trống; nếu đã được dùng/đặt trước thì cấp ID
 * khác theo đúng quy ước D{đời}_NNN, _Vn (vợ) hoặc _Rn (con rể).
 */
export function ensureUniqueMemberId(
  preferredId: string,
  details: NewMemberIdDetails,
  usedIds: Iterable<string>,
): string {
  const used = new Set(Array.from(usedIds, (id) => String(id)));
  const preferred = String(preferredId ?? '').trim();
  if (preferred && !used.has(preferred)) return preferred;

  const spouseId = String(details.spouseId ?? '').trim();
  if (details.vaiTro === 'vo_dau' && spouseId) {
    let n = 1;
    while (used.has(`${spouseId}_V${n}`)) n += 1;
    return `${spouseId}_V${n}`;
  }
  if (details.vaiTro === 'chong_re' && spouseId) {
    let n = 1;
    while (used.has(`${spouseId}_R${n}`)) n += 1;
    return `${spouseId}_R${n}`;
  }

  const doi = Math.max(1, Math.trunc(Number(details.doi) || 1));
  const prefix = `D${doi}_`;
  let n = 1;
  for (const id of used) {
    const match = id.match(new RegExp(`^D${doi}_(\\d+)$`));
    if (match) n = Math.max(n, Number(match[1]) + 1);
  }
  while (used.has(`${prefix}${String(n).padStart(3, '0')}`)) n += 1;
  return `${prefix}${String(n).padStart(3, '0')}`;
}
