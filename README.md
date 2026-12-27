# HLTmemories

App tra cứu bài và build deck Yu-Gi-Oh! cho nhóm, theo format **Classic 2014 · No Pendulum · No Link** (lá trước thời ARC-V + support của các tộc bài cũ ra đến 01/03/2016, banlist TCG 7/2014).
Có sẵn card pool 7.055 lá và banlist riêng của nhóm. App dùng được khi không có mạng và tự cập nhật.

---

## Cài app

### Android, cách dễ nhất (không cần tải file)
1. Mở **Chrome**, vào **https://cavang111.github.io/ygo_hlt/**
2. Bấm **⋮** ở góc trên bên phải → **Thêm vào màn hình chính** (có máy ghi **Cài đặt ứng dụng**) → **Cài đặt**.
3. Mở app **HLTmemories** từ màn hình chính.

### Android, cài file APK
1. Copy link **https://github.com/cavang111/ygo_hlt/releases/latest** rồi dán vào **Chrome** (đừng bấm thẳng trong Zalo).
2. Chỉ bấm vào **HLTmemories.apk**. Không bấm "Source code".
3. Tải xong thì **không giải nén**. Bấm **Mở** ở thông báo tải xuống, hoặc vào ứng dụng **Tệp** → **Tải xuống** → **HLTmemories.apk**.
4. Máy hỏi "Cài ứng dụng không rõ nguồn gốc" thì cho phép. Nếu Play Protect cảnh báo, bấm **Vẫn cài đặt**.

### iPhone / iPad
1. Mở **Safari** (bắt buộc dùng Safari), vào **https://cavang111.github.io/ygo_hlt/**
2. Bấm nút **Chia sẻ** (ô vuông có mũi tên lên) → **Thêm vào MH chính** → **Thêm**.
3. Muốn xem hình khi không có mạng: vào tab **Luật** → **Tải hết hình để xem offline** (khoảng 100 MB, dùng Wi-Fi).

**Cập nhật:** app tự cập nhật mỗi lần mở lúc có mạng, không cần cài lại.

---

## Cách dùng

### Tra cứu
- Gõ tên lá để tìm. Mỗi lá hiện luôn tình trạng banlist: ⊘ đỏ là **Cấm**, **1** là Giới hạn, **2** là Bán giới hạn.
- **Bộ lọc**: chọn được **nhiều mục cùng lúc** trong mỗi nhóm (ví dụ Hệ **Ám + Quang**, Tộc **Rồng + Chiến binh**). Lọc được theo loại bài, loại quái, Tuner/Flip…, kiểu Phép/Bẫy, cấp, ATK/DEF, archetype, banlist.
- Chạm vào một lá để xem chi tiết. **Vuốt trái/phải** để sang lá khác, nút **←** hoặc **Back** để quay lại.

### Bộ sưu tập
- Ở trang chi tiết lá: **♡ Yêu thích** để lưu nhanh, **📁 Sưu tập** để thêm vào một hoặc nhiều bộ tự tạo ("Trừ điểm gốc", "Xyz NO", "Fusion HERO"…).
- Tab **Sưu tập** cho xem, đổi tên, xóa bộ sưu tập và **tạo deck từ một bộ**. Mục **Xếp hạng** cho biết lá nào có mặt trong nhiều bộ nhất.

### Build deck (giống app Yugipedia)
1. Tab **Deck** → **＋ Deck mới** → đặt tên.
2. Trong deck, bấm nút **＋** màu vàng ở góc dưới. Màn hình Tra cứu chuyển sang **chế độ thêm lá**:
   - chọn **Thêm vào Main** hoặc **Thêm vào Side** (quái Fusion/Synchro/Xyz tự vào Extra);
   - chọn nguồn **Tất cả lá** hoặc một **bộ sưu tập** của bạn;
   - tìm/lọc như bình thường, bấm **＋** trên lá để thêm. Số màu xanh trên ảnh là số bản đã có trong deck.
   Bấm **Xong** (hoặc Back) để quay lại deck.
3. Trong deck, chạm vào một lá để **+1 / −1 bản**, **chuyển xuống Side** hoặc xem chi tiết.
4. Thanh trên cùng: **✎ đổi tên · chia sẻ/xuất · nhân bản · thử bốc bài · xóa**.
5. App **tự kiểm tra deck theo luật của nhóm**: Main 40–60 / Extra ≤15 / Side ≤15, số bản theo banlist (tính gộp cả 3 phần), lá phải có trong card pool.
6. **Chia sẻ/Xuất**: mã chia sẻ cho bạn bè, danh sách tên lá (gửi Zalo), hoặc file **.ydk** (YGOPRODeck, EDOPro…).

### Chia sẻ với bạn bè
- Ở một bộ sưu tập hoặc deck, bấm **Chia sẻ** để lấy mã (bắt đầu bằng `HLT1`), rồi gửi qua Zalo/Messenger.
- Người nhận vào tab **Sưu tập** hoặc **Deck** → **Nhập mã** → dán vào. Ở đó cũng nhập được file **.ydk**.

### Banlist & Luật
- Tab **Banlist**: danh sách Cấm / Giới hạn / Bán giới hạn.
- Tab **Luật**: luật của format và các điều app tự kiểm tra khi build deck.

---

## Câu hỏi thường gặp
- **Máy báo "định dạng tập tin không được hỗ trợ":** bạn đã tải nhầm "Source code" hoặc đã giải nén. Làm lại theo phần *Cài file APK*, hoặc dùng cách *không cần tải file*.
- **Không thấy banlist mới:** mở app lúc có mạng. Sau khi admin cập nhật, có thể mất khoảng 5 phút.
- **Bộ sưu tập và deck lưu ở đâu?** Trên chính máy của bạn. Muốn chuyển sang máy khác thì dùng **Chia sẻ** để lấy mã rồi nhập ở máy kia.
- **Nội dung hiệu ứng** là bản tiếng Anh hiện hành của YGOPRODeck, có thể khác card text thời đó.

---

*Dành cho người quản lý / phát triển: xem [`CLAUDE.md`](CLAUDE.md) (cấu trúc code, cách cập nhật banlist, cách build).*
