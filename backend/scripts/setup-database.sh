#!/bin/bash

# Script tự động setup database MySQL
# Sử dụng: ./backend/scripts/setup-database.sh

echo "🔧 Bắt đầu setup database MySQL..."

# Đọc thông tin từ .env
if [ -f backend/.env ]; then
    export $(cat backend/.env | grep -v '^#' | xargs)
else
    echo "❌ Không tìm thấy file backend/.env"
    echo "📝 Vui lòng copy backend/.env.example thành backend/.env và cấu hình"
    exit 1
fi

# Kiểm tra MySQL có chạy không
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL chưa được cài đặt hoặc không có trong PATH"
    exit 1
fi

echo "📊 Tạo database..."
mysql -h"${DB_HOST}" -u"${DB_USER}" -p"${DB_PASSWORD}" < backend/database/init.sql

if [ $? -eq 0 ]; then
    echo "✅ Database đã được tạo thành công!"
else
    echo "❌ Lỗi khi tạo database"
    exit 1
fi

echo "📋 Tạo bảng và thêm dữ liệu mẫu..."
mysql -h"${DB_HOST}" -u"${DB_USER}" -p"${DB_PASSWORD}" "${DB_NAME}" < backend/database/schema.sql

if [ $? -eq 0 ]; then
    echo "✅ Bảng và dữ liệu mẫu đã được tạo thành công!"
    echo ""
    echo "🎉 Setup hoàn tất!"
    echo "📝 Tài khoản đăng nhập:"
    echo "   - Username: CAKV, Password: password"
    echo "   - Username: ANCSKV, Password: password"
else
    echo "❌ Lỗi khi tạo bảng"
    exit 1
fi