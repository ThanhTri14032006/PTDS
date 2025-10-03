-- Tạo database
CREATE DATABASE IF NOT EXISTS household_management 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE household_management;

-- Bảng users (tài khoản đăng nhập)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  account_type ENUM('CAKV', 'ANCSKV') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng households (hộ nhân khẩu)
CREATE TABLE IF NOT EXISTS households (
  id INT AUTO_INCREMENT PRIMARY KEY,
  head_of_household_name VARCHAR(255) NOT NULL,
  cccd VARCHAR(20) NOT NULL,
  sbt VARCHAR(20),
  address TEXT,
  hamlet VARCHAR(50),
  residence_type ENUM('Thường trú', 'Tạm trú'),
  housing_type ENUM('Nhà riêng', 'Chung cư', 'Nhà thuê'),
  registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_cccd (cccd),
  INDEX idx_hamlet (hamlet),
  INDEX idx_head_name (head_of_household_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Bảng household_members (thành viên trong hộ)
CREATE TABLE IF NOT EXISTS household_members (
  id INT AUTO_INCREMENT PRIMARY KEY,
  household_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  cccd VARCHAR(20) NOT NULL,
  relationship ENUM('Chủ hộ', 'Vợ/Chồng', 'Con', 'Cha/Mẹ', 'Anh/Chị/Em', 'Khác') NOT NULL,
  is_head BOOLEAN DEFAULT FALSE,
  gender ENUM('Nam', 'Nữ') NOT NULL,
  date_of_birth DATE,
  ethnicity VARCHAR(50),
  occupation VARCHAR(100),
  phone_number VARCHAR(20),
  permanent_address TEXT,
  current_address TEXT,
  residence_status ENUM('Có mặt', 'Vắng mặt') DEFAULT 'Có mặt',
  residence_duration VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (household_id) REFERENCES households(id) ON DELETE CASCADE,
  INDEX idx_household_id (household_id),
  INDEX idx_cccd (cccd),
  INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Thêm dữ liệu mẫu cho users (mật khẩu đã được hash bằng bcrypt)
-- Password cho cả 2 tài khoản là: "password"
INSERT INTO users (username, password, account_type) VALUES
('CAKV', '$2b$10$YourHashedPasswordHere1', 'CAKV'),
('ANCSKV', '$2b$10$YourHashedPasswordHere2', 'ANCSKV')
ON DUPLICATE KEY UPDATE username=username;

-- Thêm dữ liệu mẫu cho households
INSERT INTO households (head_of_household_name, cccd, sbt, address, hamlet, residence_type, housing_type) VALUES
('Nguyễn Văn A', '0123456789', '0123456789', '123 đường 123', 'Ấp 1', 'Thường trú', 'Nhà riêng'),
('Trần Thị B', '0987654321', '0987654321', '456 đường 456', 'Ấp 2', 'Thường trú', 'Chung cư'),
('Lê Văn C', '0111222333', '0111222333', '789 đường 789', 'Ấp 1', 'Tạm trú', 'Nhà thuê')
ON DUPLICATE KEY UPDATE id=id;

-- Thêm dữ liệu mẫu cho household_members
INSERT INTO household_members (household_id, name, cccd, relationship, is_head, gender, date_of_birth, ethnicity, occupation, phone_number, permanent_address, current_address, residence_status) VALUES
(1, 'Nguyễn Văn A', '0123456789', 'Chủ hộ', TRUE, 'Nam', '1980-01-01', 'Kinh', 'Nông nghiệp', '0123456789', '123 đường 123', '123 đường 123', 'Có mặt'),
(1, 'Nguyễn Thị D', '0123456788', 'Vợ/Chồng', FALSE, 'Nữ', '1982-05-15', 'Kinh', 'Giáo viên', '0123456788', '123 đường 123', '123 đường 123', 'Có mặt'),
(1, 'Nguyễn Văn E', '0123456787', 'Con', FALSE, 'Nam', '2005-03-20', 'Kinh', 'Học sinh', '0123456787', '123 đường 123', '123 đường 123', 'Có mặt'),
(2, 'Trần Thị B', '0987654321', 'Chủ hộ', TRUE, 'Nữ', '1985-07-10', 'Kinh', 'Kinh doanh', '0987654321', '456 đường 456', '456 đường 456', 'Có mặt'),
(3, 'Lê Văn C', '0111222333', 'Chủ hộ', TRUE, 'Nam', '1990-12-25', 'Kinh', 'Công nhân', '0111222333', '789 đường 789', '789 đường 789', 'Có mặt')
ON DUPLICATE KEY UPDATE id=id;