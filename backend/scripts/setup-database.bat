@echo off
REM Script tự động setup database MySQL cho Windows
REM Sử dụng: backend\scripts\setup-database.bat

echo 🔧 Bắt đầu setup database MySQL...

REM Kiểm tra file .env
if not exist "backend\.env" (
    echo ❌ Không tìm thấy file backend\.env
    echo 📝 Vui lòng copy backend\.env.example thành backend\.env và cấu hình
    pause
    exit /b 1
)

REM Đọc thông tin từ .env
for /f "tokens=1,2 delims==" %%a in (backend\.env) do (
    if "%%a"=="DB_HOST" set DB_HOST=%%b
    if "%%a"=="DB_USER" set DB_USER=%%b
    if "%%a"=="DB_PASSWORD" set DB_PASSWORD=%%b
    if "%%a"=="DB_NAME" set DB_NAME=%%b
)

echo 📊 Tạo database...
mysql -h%DB_HOST% -u%DB_USER% -p%DB_PASSWORD% < backend\database\init.sql

if %errorlevel% neq 0 (
    echo ❌ Lỗi khi tạo database
    pause
    exit /b 1
)

echo ✅ Database đã được tạo thành công!

echo 📋 Tạo bảng và thêm dữ liệu mẫu...
mysql -h%DB_HOST% -u%DB_USER% -p%DB_PASSWORD% %DB_NAME% < backend\database\schema.sql

if %errorlevel% neq 0 (
    echo ❌ Lỗi khi tạo bảng
    pause
    exit /b 1
)

echo ✅ Bảng và dữ liệu mẫu đã được tạo thành công!
echo.
echo 🎉 Setup hoàn tất!
echo 📝 Tài khoản đăng nhập:
echo    - Username: CAKV, Password: password
echo    - Username: ANCSKV, Password: password
pause