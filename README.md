<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# Profile Fullstack · HACKATO

Portfolio Express có API, trang quản trị và truy cập LAN.


## Demo

<p align="center"><img src="docs/images/overview.svg" width="880" alt="Profile Fullstack · HACKATO"></p>

Minh họa chức năng, không phải screenshot.

URL demo công khai: **[CẦN BỔ SUNG]**. Chạy cục bộ theo hướng dẫn bên dưới.

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tính năng chính](#tính-năng-chính)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Yêu cầu hệ thống và cài đặt](#yêu-cầu-hệ-thống-và-cài-đặt)
- [Cách dùng](#cách-dùng)
- [Cấu hình và biến môi trường](#cấu-hình-và-biến-môi-trường)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Kiểm thử](#kiểm-thử)
- [Lộ trình](#lộ-trình)
- [Đóng góp](#đóng-góp)
- [Câu hỏi thường gặp](#câu-hỏi-thường-gặp)
- [Giấy phép và liên hệ](#giấy-phép-và-liên-hệ)

## Giới thiệu

Bản portfolio có backend dành cho người muốn sửa nội dung qua giao diện thay vì chỉnh mã tĩnh.

## Tính năng chính

- API đọc dữ liệu công khai và quản trị có session/CSRF.
- Bio, dự án, kế hoạch, liên hệ, responsive.
- Hỗ trợ LAN và deploy server Node.js/Docker.

## Công nghệ sử dụng

Node.js 20+, Express 5, Helmet, session-file-store, HTML/CSS/JS.

## Yêu cầu hệ thống và cài đặt

Node.js 20+, npm, Git. Windows/Linux/macOS:

```bash
git clone https://github.com/duongdvh/Profile-Fullstack.git
cd Profile-Fullstack
npm install
```

Sao chép `.env.example` thành `.env`, điền mật khẩu và secret riêng theo mục cấu hình, rồi `npm start`. Mở http://localhost:3000/.

## Cách dùng

Mở website, vào `/admin.html` để chỉnh profile khi đã đăng nhập. Có thể chỉnh `data/profile.json` thủ công. Trên LAN, dùng IP máy chủ/cổng 3000; chỉ cho phép firewall mạng tin cậy.

## Cấu hình và biến môi trường

`.env`: `HOST`, `PORT`, `NODE_ENV`, `PUBLIC_ORIGIN` (HTTPS chính xác khi production), `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `DATA_DIR` tùy chọn. Tạo secret: `node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"`. Không dùng giá trị mẫu hay commit `.env`. Dockerfile và `render.yaml` có sẵn; dùng lưu trữ bền cho data/session, HTTPS reverse proxy khi public.

Lượt truy cập hôm nay tính theo giờ Việt Nam. Máy chủ tạo số nền ngẫu nhiên từ 20 đến 100 rồi cộng một lượt cho mỗi trình duyệt trong ngày. Mã ngẫu nhiên trong bộ nhớ trình duyệt giúp tránh đếm lại khi tải lại trang. Tệp daily-visits.json nằm trong DATA_DIR. Để giữ số lượt qua lần khởi động lại, triển khai một tiến trình với thư mục dữ liệu bền vững.

Danh sách dự án mặc định nằm trong data/profile.json và khớp với bản Profile tĩnh. Nếu từng lưu hồ sơ qua trang quản trị vào DATA_DIR riêng, hồ sơ đã lưu vẫn được ưu tiên.

## Cấu trúc thư mục

- `server.js`
- `public/`
- `data/profile.json`
- `.env.example`
- `Dockerfile`
- `render.yaml`
- `deploy/`
- `SECURITY.md`
- `test/`

## Kiểm thử

```sh
npm test
```

## Lộ trình

[CẦN BỔ SUNG] — lộ trình chính thức chưa xác nhận.

## Đóng góp

Hướng dẫn `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Mở issue hoặc PR, giữ phạm vi nhỏ, kiểm tra thay đổi, không commit token hoặc dữ liệu riêng tư.

## Câu hỏi thường gặp

**Có chạy trên GitHub Pages?** Không, cần Express. **Lộ secret?** Đổi mật khẩu/secret, kiểm tra session và lịch sử Git; xem SECURITY.md.

## Giấy phép và liên hệ

Xem điều khoản và phạm vi trong [LICENSE hiện có](LICENSE). Tài liệu này không thay đổi giấy phép hoặc quyền đối với tài nguyên.

Chủ repo / liên hệ: [@duongdvh](https://github.com/duongdvh). Báo lỗi tại [Issues](https://github.com/duongdvh/Profile-Fullstack/issues).

**Tài liệu chi tiết trước lần chuẩn hóa:** [README.md](https://github.com/duongdvh/Profile-Fullstack/blob/c12dd48e4300270d3b725f3411d8ae860083192d/README.md). Giữ liên kết để tra cứu hướng dẫn nâng cao và quy tắc cũ; kiểm tra lại nếu mã nguồn thay đổi.
