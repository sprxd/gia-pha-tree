import { checkDataRules } from '../src/utils/dataRules.mjs';

const daughter = {
  id: 'D6_008', ho_ten: 'CON GAI', vai_tro: 'con_gai', gioi_tinh: 'Nu',
  doi: 6, id_bo: 'D5_001', id_chong: '', id_vo: '', thu_tu: 1,
  trang_thai: 'con_song', ghi_chu: '',
};
const sonInLaw = {
  id: 'D6_008_R1', ho_ten: 'CON RE', vai_tro: 'chong_re', gioi_tinh: 'Nam',
  doi: 6, id_bo: '', id_chong: '', id_vo: 'D6_008', thu_tu: 1,
  trang_thai: 'con_song', ghi_chu: 'Chồng của CON GAI',
};
const issues = checkDataRules([daughter, sonInLaw]).issues;
const blockingSonInLaw = issues.filter(
  (issue) => issue.memberId === sonInLaw.id && issue.level === 'block',
);
if (blockingSonInLaw.length) {
  console.error('FAIL: liên kết con rể hợp lệ bị chặn', blockingSonInLaw);
  process.exit(1);
}
const missingLink = checkDataRules([{ ...sonInLaw, id_vo: '' }]).issues;
if (!missingLink.some((issue) => issue.rule === 'R2')) {
  console.error('FAIL: con rể thiếu id_vo nhưng không bị cảnh báo R2');
  process.exit(1);
}
console.log('PASS: con rể dùng id_vo riêng, liên kết đúng con gái; thiếu id_vo bị chặn.');
