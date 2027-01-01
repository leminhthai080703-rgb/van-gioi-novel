# VẠN GIỚI — Website đọc truyện

Bộ mã nguồn tĩnh, ưu tiên điện thoại, có thể triển khai trên Vercel từ GitHub.

## Các trang đã có
- `index.html` — Trang chủ
- `explore.html` — Khám phá
- `book-detail.html` — Chi tiết truyện
- `reader.html` — Giao diện đọc chương
- `bookshelf.html` — Tủ sách
- `ranking.html` — Xếp hạng
- `profile.html` — Hồ sơ và cảnh giới đọc truyện (bản giao diện)
- `admin.html` — Giao diện quản trị minh họa

## Cấu hình Supabase
1. Mở `js/supabase-config.js`.
2. Giữ nguyên `url` đã điền sẵn.
3. Thay `DAN_PUBLISHABLE_KEY_VAO_DAY` bằng Publishable key `sb_publishable_...` của dự án Supabase.
4. Lưu thay đổi và đẩy lên GitHub. Vercel sẽ tự triển khai lại.

Không bao giờ đưa `sb_secret_...`, `service_role` hoặc bất kỳ secret key nào vào website. Publishable key chỉ được dùng cùng RLS được cấu hình đúng.

## Tình trạng chức năng — đọc kỹ
Đây là bộ giao diện hợp nhất và khung kết nối. Các trang hiện vẫn có nội dung mẫu; đăng nhập, dữ liệu truyện thật, lịch sử đọc, bình luận, đánh giá, tu vi phía máy chủ, quản trị thật và thanh toán chưa được hoàn thiện. `js/app.js` chỉ kiểm tra kết nối đọc bảng `books` và không tự ghi dữ liệu.

Để đưa vào vận hành cần hoàn thiện từng chức năng với Supabase Auth, RLS, kiểm thử quyền quản trị và backend/webhook thanh toán. Không bật thanh toán thật hoặc cấp quyền admin chỉ bằng JavaScript phía trình duyệt.

## Triển khai
Đưa các file và thư mục ở cấp cao nhất của gói này vào repository GitHub `van-gioi-novel`. Vercel đang liên kết repository đó sẽ tự deploy khi có commit mới. Framework preset: Other; Build command để trống; Output directory `.`.
