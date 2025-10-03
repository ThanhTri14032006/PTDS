import mysql from 'mysql2/promise';

export const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'household_management',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Create connection pool
export const pool = mysql.createPool(dbConfig);

// Test database connection
export async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
}

// Initialize database tables
export async function initializeDatabase() {
  try {
    const connection = await pool.getConnection();
    
    // Create users table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        account_type ENUM('CAKV', 'ANCSKV') NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Create households table
    await connection.query(`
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
        INDEX idx_hamlet (hamlet)
      )
    `);

    // Create household_members table
    await connection.query(`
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
        INDEX idx_cccd (cccd)
      )
    `);

    console.log('✅ Database tables initialized successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    return false;
  }
}