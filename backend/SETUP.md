# Hướng dẫn Setup Backend với MySQL

## Bước 1: Cài đặt MySQL

### Windows:
1. Tải MySQL từ: https://dev.mysql.com/downloads/mysql/
2. Cài đặt và nhớ mật khẩu root
3. Thêm MySQL vào PATH

### Linux/Mac:
```bash
# Ubuntu/Debian
sudo apt-get install mysql-server

# Mac
brew install mysql
```

## Bước 2: Cấu hình Backend

1. Copy file cấu hình:
```bash
cd backend
cp .env.example .env
```

2. Chỉnh sửa file `.env`:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=household_management
PORT=3001
JWT_SECRET=your-super-secret-key-change-this
```

## Bước 3: Tạo Database

### Cách 1: Sử dụng script tự động (Khuyến nghị)

**Windows:**
```bash
backend\scripts\setup-database.bat
```

**Linux/Mac:**
```bash
chmod +x backend/scripts/setup-database.sh
./backend/scripts/setup-database.sh
```

### Cách 2: Thủ công

1. Đăng nhập MySQL:
```bash
mysql -u root -p
```

2. Tạo database:
```sql
CREATE DATABASE household_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
exit;
```

3. Import schema:
```bash
mysql -u root -p household_management < backend/database/schema.sql
```

## Bước 4: Cài đặt Dependencies

```bash
cd backend
npm install
```

## Bước 5: Chạy Backend

### Development mode:
```bash
npm run dev
```

### Production mode:
```bash
npm run build
npm start
```

Backend sẽ chạy tại: `http://localhost:3001`

## Bước 6: Kiểm tra kết nối

Mở trình duyệt và truy cập:
```
http://localhost:3001/api/health
```

Nếu thấy `{"status":"OK","message":"Server is running"}` là thành công!

## Tài khoản mặc định

Sau khi setup, hệ thống tự động tạo 2 tài khoản:

- **CAKV**: 
  - Username: `CAKV`
  - Password: `password`

- **ANCSKV**:
  - Username: `ANCSKV`
  - Password: `password`

## Cấu trúc Database

### Bảng `users`
- Lưu thông tin tài khoản
- Mật khẩu được mã hóa bằng bcrypt

### Bảng `households`
- Lưu thông tin hộ nhân khẩu
- Có index cho tìm kiếm nhanh

### Bảng `household_members`
- Lưu thông tin thành viên
- Liên kết với households qua foreign key
- Tự động xóa khi xóa household (CASCADE)

## Troubleshooting

### Lỗi: "Access denied for user"
- Kiểm tra lại username/password trong `.env`
- Đảm bảo MySQL đang chạy

### Lỗi: "Cannot connect to MySQL"
- Kiểm tra MySQL service đang chạy:
  ```bash
  # Windows
  net start MySQL80
  
  # Linux
  sudo systemctl start mysql
  
  # Mac
  brew services start mysql
  ```

### Lỗi: "Database already exists"
- Không sao, script sẽ bỏ qua và tiếp tục

### Lỗi: "Port 3001 already in use"
- Đổi PORT trong file `.env`
- Hoặc tắt ứng dụng đang dùng port 3001

## API Endpoints

Xem chi tiết trong file `backend/README.md`

## Bảo mật

⚠️ **QUAN TRỌNG:**
- Đổi `JWT_SECRET` trong production
- Đổi mật khẩu mặc định
- Sử dụng HTTPS trong production
- Không commit file `.env` lên Git