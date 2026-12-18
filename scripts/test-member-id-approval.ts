import { ensureUniqueMemberId } from '../src/utils/memberId';

let failed = 0;
function check(name: string, got: string, want: string) {
  const ok = got === want;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${ok ? '' : ` — got ${got} want ${want}`}`);
  if (!ok) failed += 1;
}

check('giữ ID đề xuất nếu chưa trùng', ensureUniqueMemberId('D3_004', { doi: 3, vaiTro: 'xuat_dinh' }, ['D3_001']), 'D3_004');
check('cấp ID kế tiếp khi ID đề xuất đã tồn tại', ensureUniqueMemberId('D3_004', { doi: 3, vaiTro: 'xuat_dinh' }, ['D3_001', 'D3_004']), 'D3_005');
check(
  'bỏ qua ID đã được đề xuất giữ chỗ',
  ensureUniqueMemberId(
    'D3_004',
    { doi: 3, vaiTro: 'xuat_dinh' },
    ['D3_004']
  ),
  'D3_005'
);
check('vợ dùng hậu tố V tiếp theo', ensureUniqueMemberId('D2_001_V1', { doi: 2, vaiTro: 'vo_dau', spouseId: 'D2_001' }, ['D2_001_V1']), 'D2_001_V2');
check('con rể dùng hậu tố R tiếp theo', ensureUniqueMemberId('D2_005_R1', { doi: 2, vaiTro: 'chong_re', spouseId: 'D2_005' }, ['D2_005_R1']), 'D2_005_R2');

if (failed) process.exit(1);
console.log('Tất cả test cấp ID khi phê duyệt đạt.');
