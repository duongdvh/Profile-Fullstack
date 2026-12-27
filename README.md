# Profile Fullstack · HACKATO

**Tiếng Việt** | [English](#english)

Phiên bản fullstack độc lập của trang giới thiệu **Đào Văn Hải Dương · HACKATO**. Giao diện tiếp tục dùng hiệu ứng của profile hiện có, đọc dữ liệu từ API và có trang quản trị đăng nhập để chỉnh nội dung.

## Hai phiên bản song song

- [Profile](https://github.com/duongdvh/Profile) tiếp tục là website tĩnh GitHub Pages.
- Repo này là phiên bản fullstack riêng; thay đổi ở đây không ghi đè repo Profile.
- GitHub Pages chỉ phục vụ tệp tĩnh, vì vậy backend Express phải chạy trên host hỗ trợ Node.js.

## Tính năng

- Profile responsive, carousel ảnh, câu AI luân phiên, điều hướng và hỗ trợ giảm chuyển động.
- API `GET /api/profile`, `GET /api/health`.
- Trang `/admin.html`: đăng nhập, sửa thông tin, dự án, kế hoạch hợp tác và liên hệ.
- Dự án đang phát triển và ý tưởng tìm cộng sự được trình bày thành hai danh sách riêng.
- Express, Helmet, session cookie, CSRF, giới hạn đăng nhập, kiểm tra URL và ghi dữ liệu nguyên tử.

## Cài đặt trên máy

Cần Node.js 20 trở lên.

```bash
git clone https://github.com/duongdvh/Profile-Fullstack.git
cd Profile-Fullstack
npm install
```

Sao chép `.env.example` thành `.env`, sau đó đặt giá trị riêng:

```env
PORT=3000
NODE_ENV=development
PUBLIC_ORIGIN=http://localhost:3000
ADMIN_USERNAME=admin
ADMIN_PASSWORD=mat-khau-dai-va-rieng
SESSION_SECRET=chuoi-ngau-nhien-it-nhat-32-ky-tu
```

Không commit `.env`. Chạy `npm run dev`; mở `http://localhost:3000` và `http://localhost:3000/admin.html`. Production start command là `npm start`.

## Chỉnh sửa nội dung

Đăng nhập tại trang admin. Sửa hồ sơ, thêm/xóa dự án và kế hoạch, cập nhật liên hệ rồi bấm **Lưu thay đổi**. Backend kiểm tra dữ liệu và ghi vào `data/profile.json`; trang công khai lấy dữ liệu từ API khi được tải lại.

Ảnh mặc định lấy từ thư mục ảnh của repo Profile tĩnh. Có thể thay `photos.directory` và `photos.files` trong dữ liệu để chuyển sang host khác.

## Triển khai

Dùng dịch vụ Node.js (VPS, Render, Railway, Fly.io hoặc tương đương), Node 20+, lệnh cài `npm install`, start command `npm start`. Đặt `NODE_ENV=production`, `PUBLIC_ORIGIN` chính xác với origin HTTPS, `ADMIN_USERNAME`, `ADMIN_PASSWORD` và `SESSION_SECRET` ổn định. GitHub Pages không chạy Express.

Host cần **persistent disk** lưu `data/profile.json` và `data/sessions`. Bản hiện tại dùng file và session store trên đĩa, phù hợp một instance. Nếu filesystem tạm thời, nhiều instance hoặc cần nhiều biên tập viên, hãy chuyển sang database và session store dùng chung trước khi triển khai mở rộng. Ảnh vẫn tải từ GitHub Pages của repo tĩnh.

## API

| Method | Path | Quyền | Mục đích |
| --- | --- | --- | --- |
| GET | `/api/health` | Công khai | Health check |
| GET | `/api/profile` | Công khai | Đọc profile |
| GET | `/api/admin/session` | Session | Kiểm tra đăng nhập |
| POST | `/api/admin/login` | Giới hạn tần suất | Đăng nhập |
| GET | `/api/admin/profile` | Đăng nhập | Đọc dữ liệu biên tập |
| PUT | `/api/admin/profile` | Đăng nhập + CSRF | Lưu profile |
| POST | `/api/admin/logout` | Đăng nhập + CSRF | Đăng xuất |

## Cấu trúc

```text
data/profile.json
public/index.html
public/style.css
public/app.js
public/admin.html
public/admin.css
public/admin.js
server.js
package.json
.env.example
```

## English

A separate fullstack edition of **Hai Duong · HACKATO**'s animated profile. The original [Profile](https://github.com/duongdvh/Profile) GitHub Pages repository stays independent and unchanged. The public page reads profile data from Express; `/admin.html` provides a signed-in editor for identity, in-progress projects, open collaboration plans, and contact links.

### Requirements and local setup

Install Node.js 20 or newer:

```bash
git clone https://github.com/duongdvh/Profile-Fullstack.git
cd Profile-Fullstack
npm install
```

Copy `.env.example` to `.env`. Set a long unique `ADMIN_PASSWORD`, a stable random `SESSION_SECRET` (at least 32 characters), and `PUBLIC_ORIGIN=http://localhost:3000` for local work. Never commit `.env`.

Run `npm run dev`, then open `http://localhost:3000` and `http://localhost:3000/admin.html`. Use `npm start` to start the production server.

### Editing and deployment

The admin editor validates and saves data to `data/profile.json`; the public page reads `GET /api/profile`. Deploy to a Node.js host with Node 20+, HTTPS, and persistent storage. Configure `NODE_ENV=production`, the exact HTTPS `PUBLIC_ORIGIN`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and a stable `SESSION_SECRET`. Keep profile JSON and file sessions on persistent disk. GitHub Pages cannot run the Express backend. File storage is intended for a single instance; use a shared database and session store before horizontal scaling.

### API and security

Public endpoints are `GET /api/health` and `GET /api/profile`. Admin endpoints use an HTTP-only SameSite cookie; write requests require a CSRF token. Login is rate limited. Helmet headers, same-origin checks, JSON size limits, URL validation, and atomic profile writes are enabled. Admin access uses one environment-configured account; multi-user roles and password recovery are not included.
