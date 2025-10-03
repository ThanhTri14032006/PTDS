import { pool } from '../config/database';
import bcrypt from 'bcrypt';
import type { RowDataPacket, ResultSetHeader } from 'mysql2';

export interface User {
  id: number;
  username: string;
  password: string;
  account_type: 'CAKV' | 'ANCSKV';
  created_at: Date;
  updated_at: Date;
}

export class UserModel {
  static async findByUsername(username: string): Promise<User | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    return rows.length > 0 ? (rows[0] as User) : null;
  }

  static async create(username: string, password: string, accountType: 'CAKV' | 'ANCSKV'): Promise<number> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO users (username, password, account_type) VALUES (?, ?, ?)',
      [username, hashedPassword, accountType]
    );
    return result.insertId;
  }

  static async verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(plainPassword, hashedPassword);
  }

  static async seedDefaultUsers(): Promise<void> {
    try {
      // Check if users already exist
      const cakvUser = await this.findByUsername('CAKV');
      const ancskv = await this.findByUsername('ANCSKV');

      if (!cakvUser) {
        await this.create('CAKV', 'password', 'CAKV');
        console.log('✅ Default CAKV user created');
      }

      if (!ancskv) {
        await this.create('ANCSKV', 'password', 'ANCSKV');
        console.log('✅ Default ANCSKV user created');
      }
    } catch (error) {
      console.error('❌ Error seeding default users:', error);
    }
  }
}