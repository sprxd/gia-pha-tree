## Cài đặt từng bước

### 1. Lấy mã nguồn

Đăng nhập GitHub, bấm Fork ở góc trên phải để có bản riêng (cần bản này để Vercel tự cập nhật). Không dùng GitHub thì bấm Code > Download ZIP.

### 2. Tạo project Supabase

Tạo project mới của riêng dòng họ bạn, chọn vùng gần Việt Nam
(Singapore). Đặt mật khẩu database và lưu lại cẩn thận.

### 3. Chạy file SQL

Mở **SQL Editor → New query**, dán toàn bộ nội dung `supabase/schema.sql`
và chạy. File này tạo đủ bảng, bucket ảnh `gia-pha-media`, hàm lưu chỉ
Admin và bật RLS: chưa đăng nhập (anon) không đọc, không ghi được gì;
Thành viên chỉ đọc + gửi đề xuất; chỉ Admin ghi dữ liệu chính.

### 4. Tạo tài khoản đăng nhập

Trong **Authentication → Sign In / Providers**, tắt "Confirm email" và tắt
"Allow new users to sign up". Trong **Authentication → Users**, tạo hai
tài khoản với email do bạn tự chọn (email chỉ là tên tài khoản ẩn, người
dùng không phải gõ; có thể là địa chỉ tự đặt, không cần hộp thư thật):

- một email cho tài khoản Admin
- một email cho tài khoản Thành viên dùng chung

Ghi lại hai email này để điền ở bước 5. Hai email sẽ nằm trong mã chạy
trên trình duyệt (ai mở trang cũng xem được), vì vậy đừng dùng email cá
nhân nếu không muốn lộ. Tự đặt mật khẩu của riêng bạn (tối thiểu 6 ký tự). Bản này không có mật
khẩu mặc định ở bất kỳ đâu. Gán vai trò bằng `app_metadata.role`
(`admin` / `member`) cho từng tài khoản trong Authentication → Users.

### 5. Điền biến môi trường

Sao chép `.env.example` thành `.env` và điền URL + anon/publishable key
của project Supabase của bạn (Settings → API Keys), cùng hai email đã tạo
ở bước 4:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_ADMIN_EMAIL=
VITE_MEMBER_EMAIL=
```

Thiếu `VITE_ADMIN_EMAIL` hoặc `VITE_MEMBER_EMAIL` thì app báo "Chưa cấu
hình" và không đăng nhập được.

### 6. Chạy thử và deploy Vercel

```bash
npm install
npm run dev      # xem thử trên máy
npm run build    # bản triển khai
```

Deploy lên Vercel: import thư mục này thành project mới, đặt bốn biến môi
trường `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_ADMIN_EMAIL`,
`VITE_MEMBER_EMAIL` ở mục Environment Variables (Production), rồi Deploy.
Muốn Admin đổi mật khẩu ngay trong app và keep-alive chạy bằng khóa server
thì đặt thêm hai biến phía server `SUPABASE_URL` +
`SUPABASE_SERVICE_ROLE_KEY` (không tiền tố `VITE_`). Trước khi deploy
project nào cũng phải đặt `VITE_ADMIN_EMAIL`/`VITE_MEMBER_EMAIL` đúng email
tài khoản đang có trong Supabase Auth của project đó.

Supabase gói Free chỉ chạy 2 project cùng lúc và tự tạm dừng project sau
khoảng 7 ngày ít hoạt động (bấm Resume trong vòng 1 năm thì trở lại nguyên
trạng; quá hạn phải tải bản sao lưu dựng project mới). Gói Free cũng không
có sao lưu tự động hằng ngày: Admin cần tự xuất/sao lưu dữ liệu mỗi tháng
1 lần, giữ 3 bản gần nhất trên Drive hoặc máy tính. App có sẵn lịch
keep-alive chạy hằng ngày `/api/keep-alive` (khai báo trong `vercel.json`)
đọc nhẹ database để giữ project hoạt động, không phụ thuộc nhắc giỗ hay
email; deploy đúng hướng dẫn trên Vercel thì lịch này tự chạy, người dùng
không phải tự vào app để giữ hoạt động. Lịch này dùng các biến Supabase ở
trên, không cần cấu hình thêm; nếu đặt `SUPABASE_URL` +
`SUPABASE_SERVICE_ROLE_KEY` thì nó dùng khóa server. Nhắc giỗ qua email là tùy chọn: đặt
thêm biến phía server `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`,
`RESEND_API_KEY`, `REMINDER_FROM_EMAIL`, `CRON_SECRET` trên Vercel
(tuyệt đối không tiền tố `VITE_`, không đưa vào code/repo).

### 7. Nạp dữ liệu mẫu, rồi nhập họ của bạn

- Đăng nhập Admin, dùng nút nạp dữ liệu mẫu để xem thử họ "Mẫu"
  (`data/gia-pha-mau.csv`, 23 cột).
- Khi dùng thật: xóa dữ liệu mẫu, chuẩn bị file CSV của dòng họ bạn theo
  đúng 23 cột của file mẫu, kiểm tra bằng
  `node scripts/validate-csv.mjs <file.csv>`, rồi đăng nhập Admin và nhập
  qua giao diện (có màn hình So sánh trước khi lưu).
- Ảnh kèm theo là bản không chữ; thay bằng ảnh của dòng họ bạn trong
  `public/images/`, `public/icon-192.png`, `public/icon-512.png`.

## Đăng nhập

Hộp đăng nhập chỉ có ô mật khẩu và một nút **ĐĂNG NHẬP** duy nhất: gõ mật
khẩu Thành viên thì vào tư cách Thành viên, gõ mật khẩu Admin thì vào tư
cách Admin (quyền lấy từ vai trò trong phiên đăng nhập, không chọn nhầm
nút được). Khách chưa đăng nhập không xem được dữ liệu. Admin đổi được mật
khẩu cả Thành viên và Admin bằng nút "Đổi mật khẩu" trên thanh trên (chỉ
Admin thấy), bắt buộc xác nhận mật khẩu Admin hiện tại; mật khẩu Admin
không được trùng mật khẩu Thành viên. Quên mật khẩu Admin thì đặt lại trong
Supabase Dashboard (Authentication → Users).

Đăng nhập báo sai mật khẩu dù đã tạo tài khoản: kiểm tra 4 điểm — (1) Vercel
`VITE_ADMIN_EMAIL`/`VITE_MEMBER_EMAIL` phải khớp đúng từng ký tự email trong
Supabase Authentication → Users của cùng project; (2) sửa env xong phải
Redeploy trên Vercel mới có hiệu lực; (3) mật khẩu gõ phải đúng mật khẩu đã
đặt khi tạo user, không phải mật khẩu Vercel/Supabase; (4) không nhầm project
Supabase/Vercel. Giao diện Authentication → Users có thể khác ảnh hướng dẫn
theo bản Supabase, chỉ cần thấy đủ 2 email và vai trò `admin`/`member`.

## Cập nhật từ bản cũ

Đã cài bản trước thì không cần cài lại và không mất dữ liệu/xác nhận:
1. Sao lưu dữ liệu hiện tại trước khi cập nhật.
2. Lấy code mới (Fork tự cập nhật hoặc tải ZIP đè).
3. Trong SQL Editor chạy các migration còn thiếu theo đúng thứ tự số:
   `supabase/migrations/0001_nhap_lieu.sql` →
   `supabase/migrations/0002_xoa_anh.sql` →
   `supabase/migrations/0003_hien_thi_pha_do_file_in.sql`.
   Cả ba file đều chạy lại nhiều lần không lỗi, không xóa dữ liệu; đã chạy
   file nào rồi chạy lại vẫn an toàn. Không chắc mình đang ở bản nào thì cứ
   chạy đủ cả ba theo thứ tự trên.
4. Đặt thêm biến server ở bước 6 nếu chưa có, rồi deploy lại và kiểm tra
   số người, số đã xác nhận còn nguyên.

**Cài mới từ đầu:** chỉ chạy `supabase/schema.sql` (đã gộp đủ 0001–0003),
không chạy thêm migration. **Bản cũ nâng cấp:** không chạy lại `schema.sql`,
chỉ chạy migration còn thiếu như bước 3. Từ nay migration mới đánh số liên
tục `0004_...`, `0005_...` và ghi vào `CHANGELOG.md`.

Bản mới bỏ nút Copy link chi trong bảng Tiến độ (nút copy link trong hồ sơ từng người vẫn còn). Trong Tiến độ xác nhận, chọn Tất cả/Đã/Chưa
rồi bấm Hiển thị danh sách của từng chi; danh sách hiện họ tên, năm sinh,
năm mất, ngày giỗ. Điền tên người xác nhận ở đầu bảng, bấm XÁC NHẬN màu cam
một chạm để chuyển Đã xác nhận xanh lá.

Nhà nhiều vợ: mở hồ sơ chồng, chọn một vợ rồi bấm lên/xuống; các vị trí còn
lại tự đánh số lại. Admin áp dụng ngay, Thành viên xếp xong gửi đề xuất.

Mỗi người có tích "Hiển thị trên phả đồ và file in", mặc định bật. Bỏ tích
thì người đó ẩn khỏi cả phả đồ online và bản in, chỉ còn trong chi tiết mối
quan hệ của chồng/con/cháu. Mục In ấn có Danh sách ẩn trên phả đồ và file in
để xem và mở hồ sơ tích lại.

Tài khoản Thành viên là tài khoản dùng chung cho cả họ, nên app không biết
chắc ai đang bấm: người có mật khẩu Thành viên có thể gõ tên người khác khi
xác nhận hay đề xuất sửa. Bù lại, mọi thay đổi đều ghi vào nhật ký (tên đã
gõ, thời gian, giá trị cũ và mới) và Admin hoàn tác được. Chỉ chia mật khẩu
Thành viên trong con cháu trong họ, và đổi mật khẩu khi nghi bị lộ.

Xuất ảnh in khổ 120×240 ra JPEG 9600×4800px chất lượng cao (khoảng
10MB), bấm tải ngay trên điện thoại được; máy yếu tự thử lại khổ nhỏ hơn
để vẫn tải được.

## Vận hành và sao lưu

- Keep-alive của Vercel tự chạy hằng ngày để giữ project Supabase hoạt
  động, với điều kiện app đã deploy đúng hướng dẫn và đủ biến môi trường.
- Supabase gói Free không sao lưu tự động hằng ngày. Admin tự xuất/sao lưu
  dữ liệu mỗi tháng 1 lần và giữ 3 bản gần nhất trên Drive hoặc máy tính,
  để có bản dựng lại khi project bị xóa, quá hạn tạm dừng hoặc gặp sự cố.
- Trước khi cập nhật bản mới, Admin cũng nên sao lưu một bản riêng, kiểm
  tra bản mới chạy ổn rồi mới xóa bản sao lưu cũ theo vòng giữ 3 bản.


App dùng 1 mật khẩu Admin và 1 mật khẩu Thành viên cho cả họ để người lớn tuổi dễ dùng. Đổi lại, không phân biệt được từng người đăng nhập; chỉ phát mật khẩu Thành viên trong họ, đổi mật khẩu khi lộ, và Admin chỉ giao cho người phụ trách gia phả.
