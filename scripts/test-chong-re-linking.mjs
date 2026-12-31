import fs from 'node:fs';
import assert from 'node:assert/strict';

const proposal = fs.readFileSync('src/components/ProposalModal.tsx', 'utf8');
const store = fs.readFileSync('src/hooks/useGenealogyStore.ts', 'utf8');
const detail = fs.readFileSync('src/components/MemberDetailDrawer.tsx', 'utf8');
const tree = fs.readFileSync('src/utils/treeLayout.ts', 'utf8');
const canvas = fs.readFileSync('src/components/OrgChartCanvas.tsx', 'utf8');

assert.match(proposal, /spouseIntent === 'son_in_law' \? m\.vai_tro === 'con_gai' : m\.vai_tro === 'xuat_dinh'/, 'Luồng thêm vợ và thêm con rể phải lọc đúng vai trò');
assert.match(proposal, /generateNextMemberId\(member\.doi, 'chong_re', member\.id\)/, 'Con rể phải cấp mã riêng theo ID con gái');
assert.match(proposal, /draft\.vai_tro !== 'chong_re'.*draft\.id_vo/s, 'Đề xuất con rể phải xác nhận vai trò và id_vo');
assert.match(store, /vaiTro === 'chong_re' && husbandId[\s\S]*?\$\{husbandId\}_R\$\{idx\}/, 'ID con rể dùng nhánh _R riêng');
assert.match(store, /vaiTro === 'vo_dau' && husbandId[\s\S]*?\$\{husbandId\}_V\$\{idx\}/, 'ID vợ vẫn dùng nhánh _V riêng');
assert.match(detail, /member\.vai_tro === 'con_gai'[\s\S]*?Thêm chồng/, 'Hồ sơ con gái có nút Thêm chồng');
assert.match(detail, /Chồng của \{wifeOfSonInLaw\.ho_ten\}/, 'Hồ sơ con rể ghi rõ chồng của ai');
assert.match(tree, /m\.vai_tro === 'chong_re'[\s\S]*?wivesByHusband\.set\(wife\.id, list\)/, 'Con rể được gắn vào ô gia đình của con gái');
assert.match(canvas, /wife\.vai_tro === 'chong_re'[\s\S]*?Con rể/, 'Dòng con rể có nhãn riêng trên cây');

console.log('test-chong-re-linking: 9/9 đạt');
