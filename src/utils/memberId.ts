
import type { VaiTro } from '../types/genealogy';

export interface NewMemberIdDetails {
  doi: number;
  vaiTro: VaiTro | string;
  spouseId?: string;
}

export function ensureUniqueMemberId(
  preferredId: string,
  details: NewMemberIdDetails,
  usedIds: Iterable<string>,
): string {
  const used = new Set(
    Array.from(usedIds, id => String(id).trim())
  );

  const preferred = String(preferredId ?? '').trim();

  // Giữ ID đề xuất nếu chưa tồn tại hoặc chưa được giữ chỗ.
  if (preferred && !used.has(preferred)) {
    return preferred;
  }

  const spouseId = String(details.spouseId ?? '').trim();

  // Cấp ID riêng cho vợ.
  if (details.vaiTro === 'vo_dau' && spouseId) {
    let n = 1;
    while (used.has(`${spouseId}_V${n}`)) n++;
    return `${spouseId}_V${n}`;
  }

  // Cấp ID riêng cho con rể.
  if (details.vaiTro === 'chong_re' && spouseId) {
    let n = 1;
    while (used.has(`${spouseId}_R${n}`)) n++;
    return `${spouseId}_R${n}`;
  }

  // Tìm ID trống nhỏ nhất của thế hệ.
  const doi = Math.max(1, Math.trunc(Number(details.doi) || 1));

  let n = 1;

for (const id of used) {
  const match = id.match(new RegExp(`^D${doi}_(\\d+)$`));

  if (match) {
    n = Math.max(n, Number(match[1]) + 1);
  }
}

while (used.has(`D${doi}_${String(n).padStart(3, '0')}`)) {
  n++;
}

return `D${doi}_${String(n).padStart(3, '0')}`;
