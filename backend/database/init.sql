-- Script đơn giản để tạo database
-- Chạy lệnh: mysql -u root -p < backend/database/init.sql

CREATE DATABASE IF NOT EXISTS household_management 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE household_management;

SELECT 'Database household_management đã được tạo thành công!' AS Message;