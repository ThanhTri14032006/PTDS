# 📚 Hướng dẫn Setup Hoàn chỉnh - Hệ Thống Quản Lý Dữ Liệu Nhân Khẩu

## 🎯 Tổng quan

Dự án gồm 2 phần:
- **Backend**: Node.js + Express + MySQL (Port 3001)
- **Frontend**: React + TypeScript + MUI (Port 5173)

## 📋 Yêu cầu hệ thống

- Node.js >= 16.x
- MySQL >= 8.0
- npm hoặc yarn
- Git

---

## 🔧 PHẦN 1: SETUP BACKEND

### Bước 1: Cài đặt MySQL

#### Windows:
1. Tải MySQL: https://dev.mysql.com/downloads/mysql/
2. Chạy installer và làm theo hướng dẫn
3. Nhớ mật khẩu root bạn đặt
4. Thêm MySQL vào PATH (thường tự động)

#### Linux (Ubuntu/Debian):
```bash
sudo apt-get update
sudo apt-get install mysql-server
sudo mysql_secure_installation
```

#### Mac:
```bash
brew install mysql
brew services start mysql
```

### Bước 2: Cấu hình Backend

```bash
# Di chuyển vào thư mục backend
cd backend

# Copy file cấu hình
cp .env.example .env

# Cài đặt dependencies
npm install
```

### Bước 3: Chỉnh sửa file `.env`

Mở file `backend/.env` và điền thông tin:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=household_management
PORT=3001
JWT_SECRET=change-this-to-a-random-secret-key
NODE_ENV=development
```

### Bước 4: Tạo Database

#### Cách 1: Tự động (Khuyến nghị) ⭐

**Windows:**
```bash
backend\scripts\setup-database.bat
```

**Linux/Mac:**
```bash
chmod +x backend/scripts/setup-database.sh
./backend/scripts/setup-database.sh
```

#### Cách 2: Thủ công

```bash
# Đăng nhập MySQL
mysql -u root -p

# Trong MySQL console:
CREATE DATABASE household_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
exit;

# Import schema
mysql -u root -p household_management < backend/database/schema.sql
```

### Bước 5: Chạy Backend

```bash
cd backend
npm run dev
```

✅ Backend đang chạy tại: `http://localhost:3001`

Kiểm tra: Mở trình duyệt và vào `http://localhost:3001/api/health`

---

## 🎨 PHẦN 2: SETUP FRONTEND

### Bước 1: Cấu hình Frontend

```bash
# Quay về thư mục gốc
cd ..

# Copy file cấu hình
cp .env.example .env

# Cài đặt dependencies
npm install
```

### Bước 2: Chỉnh sửa file `.env`

Mở file `.env` (ở thư mục gốc) và điền:

```env
VITE_API_URL=http://localhost:3001/api
```

### Bước 3: Chạy Frontend

```bash
npm run dev
```

✅ Frontend đang chạy tại: `http://localhost:5173`

---

## 🚀 KIỂM TRA HỆ THỐNG

### 1. Kiểm tra Backend
Mở trình duyệt:
```
http://localhost:3001/api/health
```
Kết quả: `{"status":"OK","message":"Server is running"}`

### 2. Kiểm tra Frontend
Mở trình duyệt:
```
http://localhost:5173
```
Bạn sẽ thấy trang đăng nhập với nền văn hóa Việt Nam

### 3. Đăng nhập

Sử dụng một trong hai tài khoản:

**Tài khoản 1:**
- Username: `CAKV`
- Password: `password`

**Tài khoản 2:**
- Username: `ANCSKV`
- Password: `password`

---

## 📁 Cấu trúc thư mục

```
PhucTraDanSo/
├── backend/                    # Backend API
│   ├── config/                # Cấu hình database
│   ├── database/              # SQL scripts
│   │   ├── init.sql          # Tạo database
│   │   └── schema.sql        # Tạo bảng + dữ liệu mẫu
│   ├── middleware/            # Auth middleware
│   ├── models/                # Database models
│   ├── routes/                # API routes
│   ├── scripts/               # Setup scripts
│   ├── .env                   # Cấu hình (tạo từ .env.example)
│   ├── package.json
│   ├── server.ts              # Entry point
│   └── README.md              # Tài liệu Backend
│
├── frontend/                  # Frontend
│   ├── src/                   # Source code
│   │   ├── components/        # React components
│   │   ├── store/             # Redux store
│   │   ├── types/             # TypeScript types
│   │   ├── theme/             # MUI theme
│   │   ├── utils/             # Utilities
│   │   └── App.tsx            # Main app
│   ├── .env                   # Frontend config
│   ├── package.json           # Frontend dependencies
│   ├── vite.config.ts         # Vite config
│   └── README.md              # Tài liệu Frontend
│
├── SETUP_GUIDE.md             # Hướng dẫn này
└── README.md                  # Tài liệu tổng quan
```

---

## 🔍 Troubleshooting

### Backend không chạy được

**Lỗi: "Access denied for user"**
- ✅ Kiểm tra username/password trong `backend/.env`
- ✅ Đảm bảo MySQL đang chạy

**Lỗi: "Cannot connect to MySQL"**
```bash
# Windows
net start MySQL80

# Linux
sudo systemctl start mysql

# Mac
brew services start mysql
```

**Lỗi: "Port 3001 already in use"**
- Đổi PORT trong `backend/.env`
- Hoặc tắt ứng dụng đang dùng port 3001

### Frontend không kết nối được Backend

**Lỗi: "Network Error" hoặc "Failed to fetch"**
- ✅ Kiểm tra Backend đang chạy tại port 3001
- ✅ Kiểm tra `VITE_API_URL` trong `.env` đúng chưa
- ✅ Restart lại frontend sau khi đổi `.env`

### Không đăng nhập được

**Lỗi: "Thông tin đăng nhập không chính xác"**
- ✅ Kiểm tra database đã có dữ liệu users chưa
- ✅ Chạy lại script setup database
- ✅ Username phải là `CAKV` hoặc `ANCSKV` (viết hoa)
- ✅ Password là `password` (viết thường)

---

## 📊 Database Schema

### Bảng `users`
```sql
- id (INT, PRIMARY KEY)
- username (VARCHAR)
- password (VARCHAR, hashed)
- account_type (ENUM: CAKV, ANCSKV)
- created_at, updated_at
```

### Bảng `households`
```sql
- id (INT, PRIMARY KEY)
- head_of_household_name (VARCHAR)
- cccd (VARCHAR)
- sbt (VARCHAR)
- address (TEXT)
- hamlet (VARCHAR)
- residence_type (ENUM)
- housing_type (ENUM)
- registration_date, created_at, updated_at
```

### Bảng `household_members`
```sql
- id (INT, PRIMARY KEY)
- household_id (INT, FOREIGN KEY)
- name (VARCHAR)
- cccd (VARCHAR)
- relationship (ENUM)
- is_head (BOOLEAN)
- gender (ENUM)
- date_of_birth (DATE)
- ethnicity, occupation, phone_number
- permanent_address, current_address
- residence_status (ENUM)
- created_at, updated_at
```

---

## 🔐 Bảo mật

⚠️ **QUAN TRỌNG cho Production:**

1. Đổi `JWT_SECRET` trong `backend/.env`
2. Đổi mật khẩu mặc định của users
3. Sử dụng HTTPS
4. Cấu hình CORS đúng domain
5. Không commit file `.env` lên Git
6. Backup database thường xuyên

---

## 📞 Hỗ trợ

Nếu gặp vấn đề:
1. Kiểm tra logs trong terminal
2. Xem file `backend/README.md` và `backend/SETUP.md`
3. Đảm bảo tất cả dependencies đã được cài đặt
4. Restart cả Backend và Frontend

---

## ✅ Checklist Setup

- [ ] MySQL đã cài đặt và đang chạy
- [ ] Database `household_management` đã được tạo
- [ ] File `backend/.env` đã được cấu hình
- [ ] Backend dependencies đã cài đặt (`npm install`)
- [ ] Backend đang chạy tại port 3001
- [ ] File `.env` (frontend) đã được cấu hình
- [ ] Frontend dependencies đã cài đặt
- [ ] Frontend đang chạy tại port 5173
- [ ] Đăng nhập thành công với tài khoản CAKV/ANCSKV

---

🎉 **Chúc mừng! Hệ thống đã sẵn sàng sử dụng!**