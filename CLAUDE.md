# CLAUDE.md — HLTmemories (bàn giao bối cảnh)

File này để Claude Code nắm bối cảnh dự án. Người dùng **không biết code** và trao đổi bằng **tiếng Việt**: trả lời tiếng Việt, giải thích đơn giản, tự làm các bước kỹ thuật thay vì bắt họ làm.

## Dự án là gì
App tra cứu thẻ bài Yu-Gi-Oh! cho một nhóm bạn, theo **format tự chế "Classic 2014 · No Pendulum · No Link"** (đổi từ Classic 2016 ngày 27/12/2026):
card pool 6.482 lá: lá TCG trước 11/07/2014 + support (đến 01/03/2016) của tộc bài đã có trước ARC-V (theo trường archetype của YGOPRODeck, rà lại 28/12/2026 theo cả card text: thêm 26 lá — Jet Warrior, Galaxy Soldier, Constellar Diamond, tộc Destruction Sword, Fusion mới của quái cũ, Galaxy Cyclone, 5 Number chung, Fusion Substitute/Reserve; rà tiếp: thêm 17 lá TCG trước 11/07/2014 bị sót trong danh sách gốc, vd. Hierophant of Prophecy, Masked HERO Acid; thêm Cybernetic Fusion Support, Fusion Conscription; theo nhóm duyệt: Castel, họ Greed/Hole/Solemn/Anti (trừ Pot of Riches), ngoại lệ Hot Red Dragon Archfiend King Calamity; thêm 32 lá support nhân vật anime/manga trước ARC-V (Red Wyvern, Goyo, YGLD, DRL2, bài Yuma…); thêm 15 lá hỗ trợ dòng bài nhân vật cũ (Breaker the Dark Magical Warrior, Ebon Illusion Magician, Limit Overdrive, 3 Mirror Force mới…); thêm Reject Reborn, Ghost Ogre & Snow Rabbit; báo cáo rà soát: claude.ai/artifact/PMc68XqFsed4whyGR4wuYf; đã loại Odd-Eyes, Speedroid, Pendulum Magician, Skilled Magician, các họ tên chung Greed/Hole/Solemn/Anti) + Number S39: Utopia the Lightning; banlist TCG 14/07/2014. Vẫn bỏ Pendulum/Link.
- Repo: `cavang111/ygo_hlt` (public, nhánh `main`)
- Android APK: https://github.com/cavang111/ygo_hlt/releases/latest (file `HLTmemories.apk`, ~188 MB)
- Bản web / iPhone / Android-không-cần-APK: https://cavang111.github.io/ygo_hlt/ (Safari/Chrome → Thêm vào màn hình chính)
- Dữ liệu & hình thẻ: API YGOPRODeck (`db.ygoprodeck.com/api/v7`, `images.ygoprodeck.com`)

## Kiến trúc
```
www/index.html   Bộ khởi động (loader). KHÔNG chứa giao diện. Mỗi lần mở:
                 tải www/app.html trên GitHub (raw) → so HASH nội dung với bản đang dùng →
                 khác thì dùng luôn + lưu localStorage (ota_html/ota_hash), có bản dự phòng
                 (ota_prev_*) và tự quay về nếu bản mới lỗi (cờ ota_booting/ota_bad).
                 → Sửa app.html rồi commit là mọi máy TỰ CẬP NHẬT, không cần cài lại.
www/app.html     TOÀN BỘ giao diện + logic (1 file HTML/CSS/JS thuần, không framework, không build step).
                 Tab: Tra cứu (danh sách kiểu Yugipedia, bộ lọc chọn nhiều), Sưu tập, Deck, Banlist, Thông tin (data-tab="rules")
                 (khu Quản lý/PIN mở từ tab Thông tin). Hàm lọc dùng chung: filterCards(list, query, filter).
                 Bộ sưu tập & deck lưu localStorage (ygo_cols, ygo_decks) — chỉ passcode.
                 Deck: {id,name,main[],extra[],side[]} (mảng passcode, lặp = nhiều bản); validateDeck(d) → {ok, err[]}.
                 Thêm lá kiểu Yugipedia: S.addMode (deck id) → tab Tra cứu hiện #addBar (Main/Side, nguồn = bộ sưu tập),
                 nút ＋ trên từng lá (cardTile opts). Trang deck: danh sách theo Main/Extra/Side + FAB ＋ + thanh công cụ.
                 Xuất/nhập .ydk (toYdk/parseYdk); mã chia sẻ "HLT1.C.<base64url JSON>" / "HLT1.D.…" (makeCode/parseCode).
                 Trang Chi tiết toàn màn hình, vuốt trái/phải sang lá khác, nút Back Android (plugin @capacitor/app).
                 Giữ <meta name="app-version"> (chỉ còn dùng cho loader đời cũ).
www/config.json  Card pool + banlist + luật + appName + adminPinHash (SHA-256 của PIN).
                 Format: {"allowed":[id...], "banlist":{"id":0|1|2}, "rules":[[k,v]...], ...}
                 Tùy chọn kiểm tra deck:
                   "deckSize": {"mainMin":40,"mainMax":60,"extraMax":15,"sideMax":15}
                   "deckRules": [{"name":"Tối đa 3 lá Gemini","match":{"typeIncludes":["Gemini"]},"max":3,"zones":["main","extra","side"]}]
                   match hỗ trợ: frameType, typeIncludes, race, attribute, archetype, kind (monster/spell/trap), ids — mỗi trường là mảng.
                   → Khi nhóm bịa luật mới: thêm một mục vào deckRules (không cần sửa code, app tự áp dụng + hiện ở tab Thông tin).
                 App tự tải bản mới từ raw GitHub khi có mạng. KHÔNG commit trường remoteConfigUrl (CI tự thêm).
                 Phải là JSON hợp lệ — từng bị hỏng do dán đè thiếu (nhớ validate trước khi commit).
www/version.json Chỉ phục vụ loader đời cũ (APK ≤ 1.0.8). Có thể bỏ qua.
www/sw.js        Service worker cho bản web/iPhone (offline; data/ = stale-while-revalidate; img/icons/assets = cache-first).
www/assets/bg.jpg  Ảnh nền. resources/icon.jpg = ảnh gốc icon (CI tự tạo mọi cỡ icon + splash).
scripts/fetch-data.mjs  Chạy trên CI: tải dữ liệu 7.055 lá → www/data/cards.json (+ hình nhỏ → www/img/, có cache).
tools/make_icons.py     Tạo icon Android/web/iPhone + splash từ resources/icon.jpg.
tools/xlsx_to_config.py Tạo config.json từ file Excel card pool.
android/         Project Capacitor 8 (appId vn.ygotracuu.app, tên HLTmemories). Khóa ký android/app/ygo-key.keystore
                 (CÔNG KHAI, chỉ để cài trực tiếp; KHÔNG dùng cho Google Play — cần khóa bí mật riêng nếu lên CH Play).
.github/workflows/build-apk.yml  Mỗi push lên main: build APK → Release "HLTmemories 1.0.<run>" + deploy GitHub Pages (job ios-web).
tro-giup/build-apk.yml  Bản sao workflow (dự phòng). Nhớ đồng bộ khi sửa workflow.
```
Dữ liệu thẻ trong app (slim): `{id,name,type,frameType,desc,atk,def,level,race,attribute,archetype,scale,linkval,tcg,ocg,arts,url}`.
Banlist: `copiesOf(id)` → 0..3. State chính: `S.cfg, S.cards (Map), S.pool, S.ban, S.results`.

## Quy trình làm việc
1. Sửa code → thử bằng trình duyệt headless (Playwright) với dữ liệu giả, giả lập `window.Capacitor` khi cần test bản Android.
2. Commit lên `main` → GitHub Actions tự build APK + Pages (~2–5 phút).
3. Thay đổi trong `www/app.html` / `www/config.json` → tự đến máy người dùng lần mở app sau (raw GitHub cache ~5 phút).
   Thay đổi phía Android (plugin, icon, tên app, quyền) → người dùng phải cài lại APK.
- Upload qua giao diện web GitHub làm rơi thư mục/tệp bắt đầu bằng dấu chấm (`.github`, `.gitignore`).
- Mọi chữ hiển thị bằng tiếng Việt.

## Lộ trình
Mục tiêu: giúp người lâu/ít chơi **build deck nhanh nhất có thể**.
Đã xong (12/2026): bộ lọc chọn nhiều · README hướng dẫn người dùng · Bộ sưu tập (+ xếp hạng trong máy) ·
Build deck (Main/Extra/Side, giới hạn theo banlist, thêm nhanh từ tìm kiếm/bộ sưu tập) · Xuất/nhập .ydk ·
Kiểm tra deck theo luật (+ deckRules tùy biến) · Chia sẻ bộ sưu tập/deck bằng mã.
Ý tưởng tiếp theo:
- Xếp hạng lá theo bộ sưu tập của cả nhóm (cần máy chủ chung, vd. Firebase).
- Thống kê deck (tỉ lệ quái/phép/bẫy, xác suất rút), xem trước tay bài đầu.
- Đưa lên CH Play (xem Ghi chú khác).

## Ghi chú khác
- Google sẽ siết cài APK ngoài CH Play từ 2027 (Android developer verification). Bản web là đường phân phối an toàn.
- Lên CH Play: cần tài khoản 25 USD + closed test 12 người × 14 ngày; rủi ro bản quyền hình/tên lá của Konami; APK ~188 MB sát giới hạn.
- PIN quản lý đã đặt (hash trong config.json).
