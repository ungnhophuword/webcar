# WebCar - Website bán xe gắn máy

## 1. Tổng quan
WebCar là project fullstack mẫu dành cho người mới học cách xây dựng website bán xe gắn máy với:
- **Backend:** Node.js + Express + MongoDB theo mô hình MVC.
- **Frontend:** HTML + CSS + JavaScript thuần, responsive.
- **Authentication:** JWT cho admin dashboard.
- **Upload ảnh:** Local storage với Multer.
- **Email:** Nodemailer qua Gmail SMTP.

## 2. Cấu trúc thư mục
```bash
webcar/
├── public/
│   ├── admin/
│   │   ├── css/admin.css
│   │   ├── js/admin.js
│   │   └── index.html
│   ├── css/style.css
│   ├── images/
│   ├── js/main.js
│   └── index.html
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── utils/
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

## 3. Database schema
- **Users**: quản lý tài khoản admin.
- **Products**: lưu danh sách xe gắn máy, mô tả, giá, thông số.
- **Posts**: lưu bài viết tin tức.
- **Contacts**: lưu form liên hệ từ khách hàng.

## 4. Backend trước
### 4.1 Cài đặt
```bash
npm install
cp .env.example .env
```
Cập nhật các biến trong file `.env`:
- `MONGODB_URI`
- `JWT_SECRET`
- `GMAIL_USER`
- `GMAIL_APP_PASSWORD`
- `ADMIN_EMAIL`

### 4.2 Chạy project
```bash
npm run dev
```
Server mặc định chạy ở `http://localhost:5000`.

### 4.3 RESTful API chính
#### Auth
- `POST /api/auth/seed-admin` - tạo admin đầu tiên.
- `POST /api/auth/login` - đăng nhập admin.

#### Products
- `GET /api/products` - lấy danh sách xe có phân trang và filter.
- `GET /api/products/:slug` - xem chi tiết xe.
- `POST /api/products` - thêm xe mới (admin + multipart/form-data).
- `PUT /api/products/:id` - sửa xe.
- `DELETE /api/products/:id` - xóa xe.

#### Posts
- `GET /api/posts`
- `GET /api/posts/:slug`
- `POST /api/posts`
- `PUT /api/posts/:id`
- `DELETE /api/posts/:id`

#### Contacts
- `POST /api/contacts` - gửi form liên hệ.
- `GET /api/contacts` - admin xem danh sách liên hệ.

## 5. Frontend sau
### Trang người dùng
- Trang chủ hiển thị danh sách xe gắn máy.
- Tìm kiếm và lọc theo từ khóa, giá, loại xe.
- Xem chi tiết sản phẩm ngay trên trang chủ.
- Trang tin tức/blog.
- Form liên hệ gửi email về Gmail admin.

### Admin dashboard
- Đăng nhập / đăng xuất với JWT.
- Quản lý sản phẩm: thêm, sửa, xóa, upload hình.
- Quản lý tin tức: thêm, sửa, xóa.
- Xem danh sách liên hệ.

## 6. Bảo mật và validation
- Hash password bằng `bcryptjs`.
- Bảo vệ route admin bằng middleware JWT.
- Validate input với `express-validator`.
- Không lưu password dạng plain text.

## 7. Gợi ý mở rộng
- Upload Cloudinary thay cho local storage.
- Thêm rich text editor cho bài viết.
- Tách frontend sang React/Vue nếu muốn SPA.
- Triển khai Docker hoặc CI/CD.
