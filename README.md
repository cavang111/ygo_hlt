# HLTmemories

App Android tra cứu thẻ bài theo **card pool và banlist riêng** (Classic 2016 · No Pendulum · No Link).
Dữ liệu và hình của cả 7.055 lá được đóng gói sẵn trong app, nên **dùng được khi không có internet**.

---

## Hướng dẫn cho người mới bắt đầu

Bạn không cần cài gì lên máy tính. Mọi bước đều làm trên trình duyệt web.
GitHub sẽ build file APK giúp bạn, miễn phí.

### Bước 1: Tạo tài khoản GitHub
1. Vào https://github.com/signup.
2. Nhập email, mật khẩu và tên người dùng (username, ví dụ `nam-ygo`), rồi xác nhận email.

### Bước 2: Tạo kho chứa code (repository)
1. Đăng nhập GitHub, bấm dấu **+** ở góc trên bên phải → **New repository**.
2. **Repository name**: gõ `ygo-tra-cuu`.
3. Chọn **Public**. Chế độ này cần để app tự cập nhật banlist, và để GitHub build miễn phí không giới hạn.
4. **Không** tích các ô "Add a README", ".gitignore" hay "license".
5. Bấm **Create repository**.

### Bước 3: Upload code lên GitHub
1. Giải nén file `ygo-tra-cuu.zip` trên máy tính. Bạn sẽ có thư mục `ygo-tra-cuu`.
2. Ở trang repository vừa tạo, bấm vào dòng chữ **uploading an existing file**.
3. Mở thư mục `ygo-tra-cuu` trên máy, chọn **tất cả** những gì bên trong (Ctrl + A), rồi kéo thả vào trang GitHub.
   - Kéo các thứ *bên trong* thư mục, đừng kéo cả thư mục `ygo-tra-cuu`.
   - Trên Mac: bấm **Cmd + Shift + .** trong Finder để hiện các thư mục ẩn như `.github`, rồi mới chọn tất cả.
4. Đợi upload xong, kéo xuống dưới và bấm **Commit changes**.

### Bước 4: Kiểm tra thư mục `.github`
Ở trang chính của repository, bạn phải thấy thư mục **`.github`** trong danh sách.
Nếu **không thấy** (đôi khi máy tính bỏ qua thư mục ẩn), làm như sau:
1. Bấm **Add file → Create new file**.
2. Ô tên file, gõ chính xác: `.github/workflows/build-apk.yml`
3. Mở file `tro-giup/build-apk.yml` (trên GitHub hoặc trên máy), chép toàn bộ nội dung rồi dán vào.
4. Bấm **Commit changes**.

### Bước 5: Đợi GitHub build APK
1. Bấm tab **Actions** ở thanh trên cùng của repository.
2. Bạn sẽ thấy một dòng **Build APK** đang chạy (biểu tượng vòng tròn vàng).
   - Lần đầu mất khoảng **15–25 phút**, vì phải tải hình của 7.055 lá. Các lần sau chỉ khoảng 5 phút.
3. Khi hiện **dấu tích xanh ✓** là xong.
   Nếu hiện **dấu X đỏ**: bấm vào nó → bấm vào bước bị đỏ → chụp màn hình gửi người hỗ trợ.

### Bước 6: Cài app lên điện thoại
1. Trên điện thoại Android, mở trình duyệt và vào:
   `https://github.com/cavang111/ygo_hlt/releases/latest`
2. Bấm vào file **HLTmemories.apk** để tải về.
3. Mở file vừa tải. Nếu điện thoại hỏi, cho phép **cài ứng dụng từ nguồn này**.
4. Nếu Google Play Protect cảnh báo "ứng dụng không xác định", bấm **Vẫn cài đặt** (Install anyway).
   Cảnh báo này xuất hiện vì app không tải từ CH Play, không phải vì app có vấn đề.

Gửi link ở bước 1 cho bạn bè để họ tự cài.

---

## Cài trên iPhone / iPad
App iPhone là bản web cài lên màn hình chính, dùng chung giao diện và tự cập nhật như bản Android.
1. Trên iPhone, mở **Safari** (bắt buộc Safari) và vào **https://cavang111.github.io/ygo_hlt/**
2. Bấm nút **Chia sẻ** (ô vuông có mũi tên lên) → **Thêm vào MH chính** → **Thêm**.
3. Mở app **HLTmemories** từ màn hình chính (toàn màn hình, có icon riêng).
4. Muốn xem hình khi không có mạng: vào tab **Luật** → **Tải hết hình để xem offline** (dùng Wi-Fi, khoảng 100 MB).

(Lần đầu cần bật: Settings → Pages → Source: **GitHub Actions**.)

## Sửa card pool / banlist sau này

**Cách 1: sửa trong app rồi dán lên GitHub**
1. Trong app: vào tab **Quản lý** → **Bật chế độ quản lý** (nên đặt mã PIN ở mục *Cài đặt app*).
2. Ở tab Tra cứu, mở một lá để đổi số bản (0–3) hoặc gỡ lá đó khỏi pool.
3. Vào lại tab Quản lý → **Xuất config.json**. Nội dung sẽ được tự sao chép.
4. Trên GitHub, mở file `www/config.json` → bấm biểu tượng **bút chì** (Edit) → xóa hết nội dung → dán vào → **Commit changes**.

**Cách 2: sửa file Excel** rồi chạy `python3 tools/xlsx_to_config.py file.xlsx www/config.json`, sau đó upload file `www/config.json` mới lên GitHub.

**Sau khi sửa:**
- Mọi điện thoại đã cài app sẽ **tự nhận banlist mới** khi mở app lúc có mạng. Không cần cài lại.
- GitHub cũng tự build ra một APK mới, có đóng gói sẵn những lá mới thêm. Cài APK mới thì những lá đó xem được cả khi không có mạng.

## App tự cập nhật (không cần cài lại)
Mỗi lần mở app lúc có mạng, màn hình chờ hiện **"Đang kiểm tra cập nhật…"**: app tải `www/app.html` trên GitHub và so nội dung với bản đang có.
- Có thay đổi (sửa lỗi, thêm tính năng…) → **tự dùng bản mới ngay**, không cần bấm gì, không cần tăng số phiên bản.
- **Card pool / banlist** (`www/config.json`) cũng tự cập nhật như vậy.
- Không có mạng: dùng bản mới nhất đã lưu trong máy.
- Nếu một bản mới bị lỗi không mở được, lần mở sau app tự quay về bản tốt gần nhất.
- GitHub có thể mất ~5 phút sau khi commit mới phát bản mới.
- Chỉ những thay đổi phía Android (tên app, icon, plugin…) mới cần cài lại APK.

## Đổi icon app
Thay file `resources/icon.jpg` bằng ảnh vuông khác (tối thiểu 512×512), rồi commit. GitHub tự tạo đủ các cỡ icon và màn hình chờ khi build. Đổi icon thì cần cài lại APK.

## Build bản nhẹ không kèm hình
Vào tab **Actions** → chọn **Build APK** ở cột bên trái → **Run workflow** → bỏ tích ô *Đóng gói hình thẻ* → **Run workflow**.
App sẽ nhẹ hơn nhiều, nhưng hình chỉ hiện khi có mạng (hình đã xem sẽ được lưu lại).

---

## Ghi chú kỹ thuật
- App được build bằng Capacitor 8. Phần giao diện nằm trong `www/`, project Android nằm trong `android/`.
- `scripts/fetch-data.mjs` chạy lúc build: tải dữ liệu và hình từ API YGOPRODeck. Hình đã tải được GitHub giữ lại (cache), nên lần sau không tải lại.
- `android/app/ygo-key.keystore` là khóa ký app, giúp bản mới cài đè được lên bản cũ. Khóa này **không bí mật** (mật khẩu ghi sẵn trong `android/app/build.gradle`). Nó chỉ dùng để cài trực tiếp, **không dùng để đưa lên Google Play**.
- Nội dung hiệu ứng là bản tiếng Anh hiện hành của YGOPRODeck, có thể khác card text năm 2016.
- `www/` cũng chạy được như một trang web (Netlify / GitHub Pages).
