<p align="right"><a href="./README.md"><img alt="Tiếng Việt" src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge"></a> <a href="./README.en.md"><img alt="English" src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge"></a></p>

# Profile Fullstack · HACKATO
<p align="center"><strong>Website portfolio Express với quản trị, API và hỗ trợ LAN.</strong></p>
<p align="center">[GitHub](https://github.com/duongdvh/Profile-Fullstack)</p>
<p align="center"><img src="docs/images/overview.svg" alt="Profile Fullstack" width="880"></p>
<p align="center"><sub>Ảnh minh họa chức năng, không phải ảnh chụp giao diện.</sub></p>

| Điểm nổi bật | Nội dung |
|---|---|
| 01 | Express API |
| 02 | Quản trị session & CSRF |
| 03 | Giao diện responsive |

---


**Tiếng Việt** | [English](#english)

[![CI](https://github.com/duongdvh/Profile-Fullstack/actions/workflows/ci.yml/badge.svg)](https://github.com/duongdvh/Profile-Fullstack/actions/workflows/ci.yml)

### Dự án nổi bật (cập nhật từ repository công khai)

Mục dự án trên giao diện và API hiện gồm 6 repo đã đối chiếu với GitHub: [SkillLoop](https://github.com/duongdvh/SkillLoop), [Gon](https://github.com/duongdvh/Gon), [gon-kit](https://github.com/duongdvh/gon-kit), [Creator-Auto-Studio](https://github.com/duongdvh/Creator-Auto-Studio), [PC-MASTER](https://github.com/duongdvh/PC-MASTER) và [Profile-Fullstack](https://github.com/duongdvh/Profile-Fullstack). Nhãn trạng thái mô tả loại dự án và các thông tin công khai; không suy diễn rằng tất cả đã phát hành production.

**Kiểm thử 10 thiết bị mô phỏng:** Chromium tạo 10 browser context cô lập với kích thước 320, 360, 375, 390, 412, 430, 600, 768, 1024, 1440px. Các trường hợp kiểm tra truy cập public, API health, trạng thái phiên quản trị, hiển thị đủ dự án và không tràn ngang. Đây là mô phỏng CI, **không phải** kết quả trên 10 thiết bị vật lý hoặc 10 mạng LAN thật. Hạ tầng mạng Windows/router phải kiểm tra thêm trên máy chạy server.

### Phiên bản giao diện nâng cấp (V4)

- Giao diện sáng/tối có nút chuyển, lưu lựa chọn trên thiết bị; màu sắc tương phản theo theme.
- Thanh tiến độ cuộn, thanh điều hướng kính mờ cố định, chỉ báo mục đang xem và nút trở về đầu trang.
- Nền aurora CSS, chữ gradient, thẻ có ánh sáng tương tác theo trỏ chuột, hiệu ứng xuất hiện theo cuộn và nhãn ấn tượng cho ảnh chân dung.
- Bộ lọc dự án thật theo Web & App, AI, Windows và Công cụ; giữ liên kết Github và dữ liệu API gốc.
- Tôn trọng `prefers-reduced-motion`, `focus-visible`, thiết bị cảm ứng, màn hình nhỏ; không thêm thư viện hoạt ảnh hoặc tài nguyên CDN.
- CI kiểm tra sáng/tối, bộ lọc, 10 ngữ cảnh trình duyệt mô phỏng, API và trang quản trị.

### Giao diện mới

- Portfolio sáng, responsive: giới thiệu, dự án, kỹ năng, kế hoạch và liên hệ; ưu tiên đọc trên điện thoại.
- Trang admin có mục chỉnh ảnh, danh sách dự án và liên hệ; cảnh báo khi chưa lưu; không cần thêm framework.
- Kiểm thử API bằng `npm test`; GitHub Actions chạy kiểm thử Chromium tại 375, 768 và 1440 px.

Ứng dụng profile fullstack của **Đào Văn Hải Dương · HACKATO**. Repo Profile tĩnh hiện tại vẫn hoạt động độc lập; repo này thêm backend Node.js/Express và trang quản trị để cập nhật nội dung.

> **Quan trọng:** dữ liệu trong `data/profile.json` được trả công khai qua API `GET /api/profile`. Chỉ đặt thông tin bạn đồng ý công khai vào đó. Mật khẩu, token, khóa API và thông tin đăng nhập phải nằm trong `.env` ở máy chạy app hoặc mục Environment Variables/Secrets của host.

## 1. Bạn cần gì?

- Node.js phiên bản 20 trở lên (npm được cài kèm Node.js).
- Git để clone repo (hoặc tải ZIP từ GitHub).
- Trình soạn thảo văn bản như VS Code hoặc Notepad.
- Một mật khẩu quản trị riêng và một chuỗi bí mật ngẫu nhiên cho session.
- Khi đưa lên mạng: dịch vụ host chạy Node.js, HTTPS, và ổ đĩa bền vững (persistent disk).

## 2. Cài và chạy lần đầu trên Windows

Mở PowerShell trong thư mục bạn muốn chứa dự án:

```powershell
git clone https://github.com/duongdvh/Profile-Fullstack.git
cd Profile-Fullstack
node --version
npm --version
npm install
Copy-Item .env.example .env
notepad .env
```

Nếu lệnh `node --version` báo không tìm thấy Node, hãy cài Node.js LTS 20 trở lên từ trang chính thức của Node.js, đóng/mở lại PowerShell rồi chạy lại.

Mở `.env` bằng Notepad và thay các giá trị mẫu. Tạo session secret ngẫu nhiên bằng lệnh này (chạy sau khi đã cài Node):

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Dán kết quả vào `SESSION_SECRET`. Tự đặt mật khẩu dài, riêng biệt cho `ADMIN_PASSWORD`:

```env
HOST=0.0.0.0
PORT=3000
NODE_ENV=development
PUBLIC_ORIGIN=
ADMIN_USERNAME=admin
ADMIN_PASSWORD=thay-bang-mat-khau-dai-rieng
SESSION_SECRET=dan-chuoi-ngau-nhien-vua-tao-vao-day
```

Lưu `.env`, quay lại PowerShell và khởi chạy:

```powershell
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem trang profile. Mở [http://localhost:3000/admin.html](http://localhost:3000/admin.html) để đăng nhập quản trị. Khi hoàn tất, nhấn `Ctrl+C` trong PowerShell để dừng server. Lệnh chạy production là `npm start`.

## Chạy qua mạng LAN (Windows, điện thoại và máy tính cùng Wi-Fi)

1. Cài Node.js 20+, chạy `npm install` và sao chép `.env.example` thành `.env`. Đặt mật khẩu quản trị riêng và `SESSION_SECRET` ngẫu nhiên (không đưa lên GitHub).
2. Trong `.env` đặt `NODE_ENV=development`, `HOST=0.0.0.0`, `PORT=3000`. Nếu `.env` cũ không có `HOST`, server giờ cũng mặc định dùng `0.0.0.0`; `HOST=127.0.0.1` chỉ dành cho truy cập trên máy chạy server. Để `PUBLIC_ORIGIN=` trống; biến này chỉ bắt buộc cho production HTTPS.
3. Chạy `npm start`. Server sẽ in các dòng `Local: http://localhost:3000` và `LAN: http://192.168.x.x:3000` (nếu phát hiện được mạng riêng). Bạn cũng có thể chạy `ipconfig` để lấy **IPv4 Address** của Wi-Fi/Ethernet.
4. Trên thiết bị cùng mạng, truy cập `http://192.168.1.25:3000` và `http://192.168.1.25:3000/admin.html` (thay IP bằng IP thực tế). Frontend gọi API trên **cùng origin**, vì thế cookie, CSRF và việc lưu hồ sơ đều hoạt động từ địa chỉ LAN.
5. Nếu thiết bị khác không truy cập được, dùng các bước kiểm tra và quy tắc firewall bên dưới. Không mở port forwarding ra Internet.

### Sửa lỗi chỉ truy cập được trên máy chủ

- Nếu terminal in `host: 127.0.0.1`, mở `.env` và đặt `HOST=0.0.0.0`, sau đó **dừng server và chạy lại**. Tránh chạy hai server trên cùng cổng.
- Trên máy chủ mở `http://<IPv4-của-máy>:3000/api/health`, không dùng `localhost` cho bước này. Nếu lỗi ngay trên máy chủ, hãy kiểm tra cổng và `HOST`.
- Trên PowerShell của máy chủ chạy `Get-NetConnectionProfile` để kiểm tra tên mạng đang dùng. Đối với Wi-Fi cá nhân đáng tin cậy, chọn profile **Private** trong Windows Settings.
- **Chỉ khi bạn đồng ý cho các thiết bị trên LAN tin cậy truy cập**, mở PowerShell bằng quyền Administrator, tạo quy tắc firewall giới hạn ở mạng Private và subnet cục bộ:

```powershell
New-NetFirewallRule -DisplayName "Profile Fullstack LAN TCP 3000" -Direction Inbound -Action Allow -Protocol TCP -LocalPort 3000 -Profile Private -RemoteAddress LocalSubnet
```

- Nếu muốn thu hồi quyền sau này: `Remove-NetFirewallRule -DisplayName "Profile Fullstack LAN TCP 3000"` (PowerShell Administrator).
- Trên máy khác cùng Wi-Fi mở `http://<IPv4-của-máy-chủ>:3000/api/health`. Nếu không tải được, kiểm tra VPN, mạng Guest, AP/client isolation của Wi-Fi/router và firewall bên thứ ba; **không tắt toàn bộ tường lửa**.
- Nếu trang mở được nhưng đăng nhập báo `Origin không hợp lệ`, đảm bảo mở `/admin.html` từ chính địa chỉ `http://<IPv4-của-máy-chủ>:3000` và không dùng frontend chạy từ một website/domain khác. API admin yêu cầu cùng origin; trình duyệt khác thiết bị không phải lý do để từ chối. HTTP LAN không mã hóa mật khẩu, vì thế chỉ đăng nhập trên LAN riêng đáng tin cậy.



**Bảo mật:** `HOST=0.0.0.0` lắng nghe trên mọi interface IPv4, không tự giới hạn trong Wi-Fi. Chỉ sử dụng trên LAN đáng tin cậy và đặt mật khẩu mạnh; HTTP nội bộ **không mã hóa** mật khẩu truyền qua mạng. Nếu dùng mạng không tin cậy hoặc truy cập từ Internet, hãy dùng HTTPS qua reverse proxy/VPN và cấu hình `NODE_ENV=production` với `PUBLIC_ORIGIN` HTTPS cố định. Production vẫn từ chối origin khác như trước.

### English: LAN setup

Set `HOST=0.0.0.0` (or leave HOST unset to use the new LAN default), `PORT=3000`, `NODE_ENV=development`, and leave `PUBLIC_ORIGIN` blank in your private `.env`. Start with `npm start`, find your computer's private IPv4 address using `ipconfig`, then visit `http://YOUR-LAN-IP:3000` from another device on the same trusted network. Restrict port 3000 to Private networks in your OS firewall. Local HTTP is not encrypted; use a trusted LAN only, or HTTPS/VPN for remote access.

### Liên hệ đồng bộ với Profile

Trang liên hệ có Telegram, email mở ứng dụng soạn thư (`mailto:`) và biểu mẫu lời nhắn ẩn danh Google Apps Script được liên kết từ repo [Profile](https://github.com/duongdvh/Profile). Iframe tải trễ (`loading=lazy`) để giảm độ trễ tải ban đầu; nếu iframe bị trình duyệt chặn, người dùng có thể mở biểu mẫu trong tab mới. Nội dung trang hiển thị tức thì từ dữ liệu dự phòng và đồng bộ API sau đó.

## 3. Thông tin nào nằm ở file nào?

| File / nơi lưu | Nội dung | Có thể đưa lên GitHub? |
| --- | --- | --- |
| `data/profile.json` | Tên, giới thiệu, ảnh, dự án, kế hoạch, liên kết liên hệ hiển thị công khai | **Có**, nhưng chỉ khi mọi nội dung trong file được phép công khai |
| `.env.example` | Tên biến và giá trị mẫu không dùng được để đăng nhập | **Có** |
| `.env` | Mật khẩu admin, session secret, cấu hình máy cá nhân | **Không bao giờ** |
| Environment Variables / Secrets của dịch vụ host | Mật khẩu, session secret và cấu hình production | Chỉ lưu trong dashboard riêng tư của host, **không** commit |
| `data/sessions/` | Phiên đăng nhập quản trị | **Không**; đã được Git bỏ qua |
| `node_modules/` | Thư viện cài từ npm | **Không**; được tạo bằng `npm install` |
| `public/` | HTML/CSS/JS gửi tới trình duyệt | **Có**; mọi người có thể xem mã frontend |
| `server.js` | API và quy tắc xử lý phía máy chủ | **Có**; không viết secret trực tiếp trong mã |

### Quy tắc dễ nhớ

1. **Mọi thứ trong `data/profile.json` là nội dung công khai.** API công khai trả nguyên dữ liệu file này. Không thêm mật khẩu, mã xác thực, địa chỉ riêng, ghi chú nội bộ, thông tin khách hàng chưa được phép chia sẻ hoặc dữ liệu cá nhân nhạy cảm.
2. **`.env` là file bí mật tại máy chạy ứng dụng.** Không đổi tên thành `.env.example` để đưa lên GitHub; không chụp/chia sẻ màn hình có mật khẩu.
3. **Frontend không giữ bí mật được.** Bất cứ gì trong `public/*.js`, HTML, CSS hoặc request của trình duyệt đều có thể được người xem đọc. Không đặt API key ở frontend.
4. **Host online:** nhập secret vào phần Environment Variables/Secrets của host. Không chép secret vào README, GitHub Issues, commit message, ảnh chụp hay file cấu hình được commit.
5. **Đăng nhập admin không phải mã hóa nội dung profile.** Dữ liệu profile vốn được cung cấp công khai; đăng nhập chỉ bảo vệ thao tác sửa.
6. **Link liên hệ cũng là dữ liệu công khai.** Nếu link Zalo có số điện thoại trong URL, người xem có thể đọc URL trong trình duyệt hoặc API dù giao diện chỉ hiện nhãn “Kết nối qua Zalo”. Muốn không lộ số, hãy dùng liên kết chia sẻ/tên tài khoản Zalo không chứa số, nếu tài khoản có cung cấp.

## 4. Cách sửa nội dung

### Cách khuyên dùng: trang quản trị

1. Chạy server như hướng dẫn phía trên.
2. Mở `/admin.html` và nhập `ADMIN_USERNAME`, `ADMIN_PASSWORD` đã đặt trong `.env`.
3. Chỉnh thông tin cá nhân, ảnh, dự án đang phát triển, kế hoạch tìm cộng sự hoặc liên hệ. Ảnh nhận thư mục HTTPS kết thúc bằng `/` và danh sách tên tệp từng dòng. Các ảnh phải là ảnh được phép công khai.
4. Nhấn **Lưu thay đổi**. API kiểm tra dữ liệu rồi ghi vào `data/profile.json`.
5. Tải lại trang profile công khai để xem nội dung mới.

“Mục dự án đang phát triển” dành cho sản phẩm đã có mã nguồn hoặc đang được xây. “Kế hoạch và lời mời cộng tác” dành cho ý tưởng, kế hoạch hoặc phần việc mới bắt đầu. Hai nhóm được lưu riêng trong `projects` và `upcomingPlans`.

### Sửa JSON thủ công

Có thể mở `data/profile.json` và sửa JSON, nhưng cần giữ đúng dấu ngoặc kép, dấu phẩy và cấu trúc. Tạo bản sao dự phòng trước khi sửa. Nếu JSON sai, endpoint profile có thể lỗi. Khi dùng admin, app kiểm tra dữ liệu cơ bản và ghi file theo cách hạn chế file bị ghi dở.

## 5. Đưa lên host Node.js

GitHub Pages **không chạy backend Express**. Giữ GitHub Pages cho repo Profile tĩnh; triển khai repo này trên VPS hoặc dịch vụ hỗ trợ Node.js.

1. Tạo một web service từ repo `duongdvh/Profile-Fullstack`.
2. Chọn Node.js 20 trở lên.
3. Build/install command: `npm install`. Start command: `npm start`.
4. Bật HTTPS và đặt biến môi trường trong dashboard của dịch vụ:

| Biến | Giá trị production |
| --- | --- |
| `NODE_ENV` | `production` |
| `PORT` | Dùng port do host cung cấp; app mặc định 3000 nếu không có |
| `PUBLIC_ORIGIN` | Origin HTTPS chính xác, ví dụ `https://profile.example.com` (không thêm dấu `/` cuối) |
| `ADMIN_USERNAME` | Tên đăng nhập quản trị do bạn chọn |
| `ADMIN_PASSWORD` | Mật khẩu dài, riêng biệt, ít nhất 12 ký tự |
| `SESSION_SECRET` | Chuỗi ngẫu nhiên, ổn định, ít nhất 32 ký tự |

5. Gắn persistent disk tại một đường dẫn riêng (ví dụ `/var/data`), đặt `DATA_DIR=/var/data`. App đọc dữ liệu mẫu trong repo khi chưa có `profile.json` trên disk; thay đổi đầu tiên sẽ ghi vào disk. Cấp quyền ghi cho user chạy app, không mount đè thư mục mã nguồn. Nếu đã có dữ liệu, sao lưu và chuyển `profile.json` hiện tại vào disk trước khi đổi cấu hình.

### Lưu ý khi triển khai

- Không dùng giá trị mẫu trong `.env.example` ở môi trường công khai.
- Production yêu cầu `SESSION_SECRET` ngẫu nhiên ít nhất 32 ký tự, `ADMIN_PASSWORD` ít nhất 12 ký tự và `PUBLIC_ORIGIN` HTTPS chính xác; server từ chối cấu hình mẫu/thiếu. Cấu hình giả định một reverse proxy tin cậy trực tiếp trước Express; không expose trực tiếp cổng HTTP production.
- Giữ `SESSION_SECRET` ổn định khi restart để session không bị mất bất ngờ. Nếu đổi secret, các phiên đăng nhập hiện tại sẽ hết hạn.
- Hệ thống lưu file và session trên đĩa, phù hợp **một instance có persistent disk**. Filesystem tạm thời có thể xóa dữ liệu sau mỗi lần deploy/restart.
- Nếu chạy nhiều instance, dùng database và session store dùng chung trước khi mở rộng.
- API `GET /api/profile` là public. Chỉ admin endpoints mới yêu cầu đăng nhập và CSRF token.
- Ảnh mặc định được tải từ GitHub Pages của repo Profile tĩnh. Đổi `photos.directory` và `photos.files` trong dữ liệu nếu chuyển ảnh đi nơi khác.

### Kiểm tra lỗi backend

| Hiện tượng | Cách kiểm tra |
| --- | --- |
| Không tải được hồ sơ | Mở `/api/health` và `/api/profile`; xem log máy chủ; kiểm tra JSON hợp lệ và quyền đọc. |
| Không đăng nhập / cookie không lưu | Kiểm tra đúng `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `PUBLIC_ORIGIN` và HTTPS reverse proxy. |
| Lưu thất bại | Kiểm tra thông báo admin, quyền ghi `DATA_DIR`, dung lượng đĩa. |
| Mất dữ liệu sau deploy | Kiểm tra disk bền vững, đường dẫn `DATA_DIR` và sao lưu. |

Chạy `npm test` để kiểm tra health, session, CSRF, dữ liệu sai, ghi hồ sơ, đồng thời và đăng xuất. Docker: `docker build -t profile-fullstack .`; cấu hình secret qua biến môi trường hoặc `--env-file .env` khi chạy. Docker image không kèm `.env` hay session cục bộ.

## 6. Nếu lỡ lộ thông tin bí mật

1. **Thu hồi hoặc đổi ngay** mật khẩu, API key hay token bị lộ tại dịch vụ đã cấp nó. Xóa dòng khỏi file thôi là chưa đủ.
2. Nếu `.env` đã commit, đổi secrets trước; sau đó bỏ file khỏi Git và kiểm tra `git status`. Git có thể giữ nội dung cũ trong lịch sử commit, nên secret cũ phải được xem là đã lộ.
3. Đừng gửi secret mới vào chat, issue, README hoặc ảnh chụp. Đặt nó cục bộ trong `.env` hoặc trực tiếp trong mục Secrets của host.
4. Nếu chỉ lộ `SESSION_SECRET`, tạo giá trị mới bằng lệnh Node phía trên, cập nhật trên host và đăng nhập lại. Mọi session cũ sẽ mất hiệu lực.

### Độ tin cậy và kiểm soát thay đổi

- Endpoint `GET /api/ready` kiểm tra JSON hồ sơ có thể đọc được, trả HTTP 503 khi dữ liệu lỗi. Dùng cho health check ở hosting; `/api/health` chỉ cho biết tiến trình Express còn chạy.
- `GET /api/admin/profile` trả `ETag` theo nội dung file. Trang admin gửi `If-Match` khi lưu. Nếu một phiên khác đã sửa hồ sơ, server trả `409 Conflict` để tránh mất dữ liệu; hãy tải lại trang và nhập lại những thay đổi cần giữ.
- Thao tác cập nhật được xếp hàng để tránh đua tranh ghi file; tệp được ghi tạm rồi đổi tên nguyên tử. Mô hình tệp phù hợp **một tiến trình/instance** với persistent disk, chưa phải cơ sở dữ liệu đa người dùng.
- Chỉ nhập mật khẩu trên mạng LAN đáng tin cậy hoặc dùng HTTPS. Không công bố cổng HTTP quản trị lên Internet.
- Một website fullstack **không nhất thiết** cần database, framework frontend hay đăng ký tài khoản: chúng chỉ nên bổ sung khi có nhu cầu thực tế.

## 7. API và cấu trúc

| Method | Path | Quyền | Mục đích |
| --- | --- | --- | --- |
| GET | `/api/health` | Công khai | Kiểm tra server |
| GET | `/api/ready` | Công khai | Kiểm tra dữ liệu hồ sơ sẵn sàng |
| GET | `/api/profile` | Công khai | Đọc dữ liệu profile |
| GET | `/api/admin/session` | Session | Kiểm tra trạng thái đăng nhập |
| POST | `/api/admin/login` | Giới hạn tần suất | Đăng nhập |
| GET | `/api/admin/profile` | Đăng nhập | Đọc dữ liệu để sửa |
| PUT | `/api/admin/profile` | Đăng nhập + CSRF | Lưu cập nhật |
| POST | `/api/admin/logout` | Đăng nhập + CSRF | Đăng xuất |

```text
.
├── data/profile.json       # Nội dung profile công khai ban đầu
├── public/
│   ├── index.html          # Trang profile
│   ├── style.css           # Giao diện và chuyển động
│   ├── app.js              # Hiển thị profile, gọi API
│   ├── admin.html          # Trang quản trị
│   ├── admin.css
│   └── admin.js
├── server.js               # API, session, kiểm tra dữ liệu
├── package.json
├── .env.example            # Mẫu an toàn, không chứa secret thật
├── .gitignore
├── Dockerfile
└── LICENSE                 # MIT
```

## Giấy phép

Dự án được phát hành theo [MIT License](./LICENSE). Bạn được dùng, sửa, phân phối và cấp phép lại phần mềm, với điều kiện giữ thông báo bản quyền và nội dung giấy phép. Phần mềm được cung cấp “nguyên trạng”; xem toàn văn giấy phép trong file `LICENSE`.

---


## Quy tắc đặt tên và commit

Những điểm bên dưới ghi nhận cấu trúc hiện có và đề xuất cách thống nhất cho thay đổi mới; không yêu cầu đổi tên tệp hoặc sửa commit cũ.

### Đặt tên

- Giữ `server.js`, `public/index.html`, `public/admin.html`, `data/profile.json` và các đường dẫn API hiện dùng. Biến/hàm JavaScript mới ưu tiên `camelCase`, `id`/class CSS dùng `kebab-case`; không đưa `.env`, mật khẩu hoặc dữ liệu phiên lên GitHub.
- Với tệp/thư mục mới, ưu tiên tên mô tả rõ, chữ thường và gạch ngang khi phù hợp với loại dự án; không áp dụng máy móc cho tên framework, file Python hoặc những tên đã có. Đường dẫn phân biệt chữ hoa/thường; khi đổi tên cần sửa mọi tham chiếu.
- Nhánh mới có thể đặt theo mục đích như `feat/mo-ta-ngan` hoặc `fix/mo-ta-ngan`; giữ nguyên nhánh mặc định hiện tại.

### Commit

Lịch sử gần đây chủ yếu dùng thông điệp mô tả trực tiếp bằng tiếng Anh. Với commit mới, dùng câu ngắn bắt đầu bằng động từ, ví dụ `Add image preview`, `Fix mobile layout`, `Update setup guide`. Một số commit cũ có thể khác; không viết lại lịch sử.

- Chỉ đưa một nhóm thay đổi liên quan vào mỗi commit; kiểm tra `git status`, `git diff`, phần đã chọn bằng `git diff --cached` và chạy kiểm tra phù hợp trước khi commit.
- Không commit mật khẩu, token, `.env` thật, dữ liệu riêng tư hoặc file sinh không cần thiết. Khi dùng mã/tài nguyên bên ngoài, kiểm tra giấy phép, giữ thông báo bản quyền và ghi nguồn theo yêu cầu.
- Nếu có đồng tác giả thật sự, chỉ thêm `Co-authored-by: Tên <email>` khi thông tin chính xác và được đồng ý; không sửa tác giả hay viết lại lịch sử đã chia sẻ.
- Trên GitHub dùng **Commit changes…**; trên máy có thể chọn tệp bằng `git add <đường-dẫn>`, xem `git diff --cached`, rồi dùng `git commit -m "Mô tả thay đổi"`. Đẩy lên nhánh đã chọn và tạo pull request khi cần xem lại.

## English

A fullstack profile platform for **Hai Duong · HACKATO**. The original static Profile repository remains independent. This repository adds an Express API and a private editor.

> **Important:** `data/profile.json` is returned by the public `GET /api/profile` endpoint. Put only information you are comfortable publishing there. Passwords, tokens, API keys, and login credentials belong in the local `.env` file or the hosting provider's private Environment Variables/Secrets settings.

### Requirements and first local run

You need Node.js 20+, npm, Git (or download the repository ZIP), and a text editor. On Windows PowerShell:

```powershell
git clone https://github.com/duongdvh/Profile-Fullstack.git
cd Profile-Fullstack
node --version
npm --version
npm install
Copy-Item .env.example .env
notepad .env
```

If Node is not found, install Node.js LTS 20 or newer from the official Node.js website, restart PowerShell, and retry.

Generate a random session secret:

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Use the output for `SESSION_SECRET`. Set a long unique password for `ADMIN_PASSWORD`, then save `.env`:

```env
PORT=3000
NODE_ENV=development
PUBLIC_ORIGIN=http://localhost:3000
ADMIN_USERNAME=admin
ADMIN_PASSWORD=replace-with-a-long-unique-password
SESSION_SECRET=paste-the-random-value-here
```

Start with `npm run dev`. Visit `http://localhost:3000` and `http://localhost:3000/admin.html`. Stop the server with Ctrl+C. The production command is `npm start`.

### File and privacy guide

| File/location | Contents | Commit to GitHub? |
| --- | --- | --- |
| `data/profile.json` | Public identity, bio, projects, plans, contact links | Yes, only after checking every value is public |
| `.env.example` | Variable names and unusable example values | Yes |
| `.env` | Local passwords, session secret, machine settings | Never |
| Host Environment Variables/Secrets | Production credentials and configuration | Store only in the host's private settings |
| `data/sessions/` | Admin session records | No; ignored by Git |
| `node_modules/` | Installed packages | No; generated by npm |
| `public/` | Browser-delivered HTML, CSS and JavaScript | Yes; assume visitors can inspect it |
| `server.js` | API and server behavior | Yes; never hardcode secrets |

Everything in `data/profile.json` is public because the API returns the file. Frontend code cannot keep secrets. Admin authentication protects editing operations, not the public profile data. Contact URLs are also public: a Zalo URL containing a phone number may reveal it to a visitor inspecting the link/API, even when the page only displays a friendly label. Use a non-phone share link if one is available and you need the number hidden.

### Edit profile and deploy

Use `/admin.html` to edit the identity, HTTPS portrait URLs, projects in progress, collaboration plans, and contacts, then choose **Save changes**. Data is validated and written to `data/profile.json`. Projects in progress are separate from early ideas and collaboration plans.

GitHub Pages cannot run Express. Deploy this repository to a Node.js host with Node 20+, HTTPS, and a persistent disk. Set `NODE_ENV=production`, the exact HTTPS `PUBLIC_ORIGIN` without a trailing slash, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and a stable random `SESSION_SECRET` (at least 32 characters). Set the host-provided `PORT` if required. Set `DATA_DIR` to a writable persistent disk outside the application directory. The seed profile is used until the first save; migrate existing profile data before switching directories. Production requires an HTTPS origin, a unique admin password of at least 12 characters and a session secret of at least 32 characters. Run `npm test` to verify API authentication, validation, persistence and logout. CI exercises the browser at mobile, tablet and desktop widths. File-backed profile and sessions are designed for a single instance; use a shared database/session store before scaling horizontally.

### If a secret is exposed

Immediately revoke or rotate the exposed password, token, or API key at its issuer. Removing it from a file does not remove it from Git history. If `.env` was committed, rotate its values first, remove it from Git, and treat the old values as compromised. Never paste replacement secrets into issues, chat, documentation, or screenshots. Rotating `SESSION_SECRET` signs out existing sessions.

### API and license

Public endpoints: `GET /api/health` and `GET /api/profile`. Admin updates require a session and CSRF token; login attempts are rate limited. The software is available under the [MIT License](./LICENSE). Keep the copyright and license notice in copies or substantial portions.


## Naming and commit conventions

These notes describe the current structure and suggest a consistent approach for new changes; existing file names and history are not automatically renamed or rewritten.

### Naming

- Keep existing `server.js`, `public/index.html`, `public/admin.html`, `data/profile.json`, and API paths. Prefer JavaScript `camelCase` and kebab-case HTML IDs/CSS classes. Never commit `.env`, passwords, or session data.
- Prefer descriptive names for new files and folders; use lowercase kebab-case where appropriate, without overriding framework conventions or existing Python/module names. Paths are case-sensitive; update references if a rename is necessary.
- New branch names may describe their purpose, e.g. `feat/short-description` or `fix/short-description`; keep the existing default branch.

### Commits

Recent history mainly uses direct English descriptions. Use a concise imperative subject for new commits, e.g. `Add image preview`, `Fix mobile layout`, `Update setup guide`; do not rewrite existing history.

- Keep each commit focused; inspect `git status`, `git diff`, and `git diff --cached`, then run the checks relevant to the change.
- Never commit secrets, real `.env` files, private data, or unnecessary generated files. Check third-party licenses and retain required notices and attribution.
- Add a `Co-authored-by: Name <email>` trailer only for a real consenting co-author; do not rewrite shared history. On GitHub use **Commit changes…**, or stage specific files and use `git commit -m "Describe the change"`.

