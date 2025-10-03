# 🚀 BẮT ĐẦU TẠI ĐÂY

## Cấu trúc dự án

Dự án được chia thành 2 phần riêng biệt:

```
📦 PhucTraDanSo/
├── 📂 backend/     ← Backend API (Node.js + MySQL)
├── 📂 frontend/    ← Frontend Web (React + TypeScript)
└── 📄 Các file hướng dẫn
```

## ⚡ Setup nhanh (5 phút)

### Bước 1: Setup Backend

```bash
cd backend
cp .env.example .env
# Sửa file .env với thông tin MySQL của bạn
npm install
```

**Tạo database:**
- Windows: `scripts\setup-database.bat`
- Linux/Mac: `./scripts/setup-database.sh`

**Chạy backend:**
```bash
npm run dev
```
✅ Backend: http://localhost:3001

### Bước 2: Setup Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
✅ Frontend: http://localhost:5173

## 🔑 Đăng nhập

- Username: **CAKV** hoặc **ANCSKV**
- Password: **password**

## 📚 Tài liệu chi tiết

- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** ← Đọc nếu gặp vấn đề
- **[backend/README.md](backend/README.md)** ← API documentation
- **[frontend/README.md](frontend/README.md)** ← Frontend guide

## ❓ Gặp lỗi?

1. Kiểm tra MySQL đang chạy
2. Kiểm tra file `.env` đã đúng chưa
3. Xem logs trong terminal
4. Đọc phần Troubleshooting trong SETUP_GUIDE.md

## 🎯 Checklist

- [ ] MySQL đã cài đặt và chạy
- [ ] Backend đã setup và chạy (port 3001)
- [ ] Frontend đã setup và chạy (port 5173)
- [ ] Đăng nhập thành công

---

**Chúc bạn thành công! 🎉**