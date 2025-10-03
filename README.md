# Hệ Thống Quản Lý Dữ Liệu Nhân Khẩu

Ứng dụng web quản lý dữ liệu nhân khẩu với backend Node.js + MySQL và frontend React + TypeScript.

## 📁 Cấu trúc dự án

```
PhucTraDanSo/
├── backend/              # Backend API (Node.js + Express + MySQL)
│   ├── config/          # Database configuration
│   ├── database/        # SQL scripts
│   ├── middleware/      # Auth middleware
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── scripts/         # Setup scripts
│   └── server.ts        # Entry point
│
├── frontend/            # Frontend (React + TypeScript + MUI)
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── store/       # Redux store
│   │   ├── types/       # TypeScript types
│   │   ├── theme/       # MUI theme
│   │   └── utils/       # Utilities
│   └── index.html
│
├── SETUP_GUIDE.md       # Hướng dẫn setup chi tiết
└── README.md            # File này
```

## 🚀 Cài đặt nhanh

### 1. Setup Backend

```bash
cd backend
cp .env.example .env
# Chỉnh sửa .env với thông tin MySQL của bạn
npm install

# Tạo database (Windows)
scripts\setup-database.bat

# Tạo database (Linux/Mac)
chmod +x scripts/setup-database.sh
./scripts/setup-database.sh

# Chạy backend
npm run dev
```

Backend chạy tại: `http://localhost:3001`

### 2. Setup Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend chạy tại: `http://localhost:5173`

## 📖 Tài liệu

- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Hướng dẫn setup chi tiết từng bước
- **[backend/README.md](backend/README.md)** - Tài liệu Backend API
- **[backend/SETUP.md](backend/SETUP.md)** - Hướng dẫn setup Backend
- **[frontend/README.md](frontend/README.md)** - Tài liệu Frontend

## 🔑 Tài khoản đăng nhập

- **CAKV**: username `CAKV`, password `password`
- **ANCSKV**: username `ANCSKV`, password `password`

## 🛠️ Công nghệ

### Backend
- Node.js + Express
- TypeScript
- MySQL 8.0
- JWT Authentication
- Bcrypt

### Frontend
- React 19
- TypeScript
- Material-UI v7
- Redux Toolkit
- React Router v7
- Vite

## 📊 Tính năng

✅ Đăng nhập với 2 loại tài khoản (CAKV, ANCSKV)
✅ Quản lý danh sách hộ nhân khẩu
✅ Tìm kiếm và lọc theo nhiều tiêu chí
✅ Phân trang dữ liệu
✅ Thêm, sửa, xóa hộ nhân khẩu
✅ Quản lý thành viên trong hộ
✅ Xuất dữ liệu ra Excel
✅ Giao diện tiếng Việt

## 🔐 Bảo mật

⚠️ **Quan trọng cho Production:**
- Đổi `JWT_SECRET` trong `backend/.env`
- Đổi mật khẩu mặc định
- Sử dụng HTTPS
- Cấu hình CORS đúng domain
- Backup database thường xuyên

## 📞 Hỗ trợ

Nếu gặp vấn đề, xem:
1. [SETUP_GUIDE.md](SETUP_GUIDE.md) - Hướng dẫn chi tiết
2. Phần Troubleshooting trong SETUP_GUIDE.md
3. Logs trong terminal

## 📝 License

MIT