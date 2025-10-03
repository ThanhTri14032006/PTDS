# Household Management System - Backend

Backend API cho hệ thống quản lý dữ liệu nhân khẩu sử dụng Node.js, Express và MySQL.

## Yêu cầu hệ thống

- Node.js >= 16.x
- MySQL >= 8.0
- npm hoặc yarn

## Cài đặt

1. Cài đặt dependencies:
```bash
cd backend
npm install
```

2. Tạo database MySQL:
```sql
CREATE DATABASE household_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

3. Cấu hình môi trường:
```bash
cp .env.example .env
```

Chỉnh sửa file `.env` với thông tin database của bạn:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=household_management
PORT=3001
JWT_SECRET=your-secret-key
```

4. Khởi động server:
```bash
npm run dev
```

Server sẽ chạy tại `http://localhost:3001`

## Cấu trúc Database

### Bảng `users`
- Lưu thông tin tài khoản CAKV và ANCSKV
- Mật khẩu được mã hóa bằng bcrypt

### Bảng `households`
- Lưu thông tin hộ nhân khẩu
- Bao gồm: tên chủ hộ, CCCD, địa chỉ, ấp, loại cư trú, v.v.

### Bảng `household_members`
- Lưu thông tin thành viên trong hộ
- Liên kết với bảng households qua foreign key
- Tự động xóa khi xóa household (CASCADE)

## API Endpoints

### Authentication
- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/verify` - Xác thực token

### Households
- `GET /api/households` - Lấy danh sách hộ (có filter & pagination)
- `GET /api/households/:id` - Lấy chi tiết hộ
- `POST /api/households` - Tạo hộ mới
- `PUT /api/households/:id` - Cập nhật hộ
- `DELETE /api/households/:id` - Xóa hộ

### Members
- `GET /api/members/household/:householdId` - Lấy danh sách thành viên
- `POST /api/members` - Thêm thành viên
- `PUT /api/members/:id` - Cập nhật thành viên
- `DELETE /api/members/:id` - Xóa thành viên

## Tài khoản mặc định

Hệ thống tự động tạo 2 tài khoản:
- Username: `CAKV`, Password: `password`
- Username: `ANCSKV`, Password: `password`

## Scripts

- `npm run dev` - Chạy server ở chế độ development
- `npm run build` - Build production
- `npm start` - Chạy production server

## Bảo mật

- Tất cả API endpoints (trừ login) yêu cầu JWT token
- Mật khẩu được hash bằng bcrypt
- CORS được cấu hình cho phép frontend truy cập

## Lưu ý

- Đổi JWT_SECRET trong production
- Backup database thường xuyên
- Sử dụng HTTPS trong production