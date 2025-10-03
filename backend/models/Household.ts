import { pool } from '../config/database';
import type { RowDataPacket, ResultSetHeader } from 'mysql2';

export interface Household {
  id: number;
  head_of_household_name: string;
  cccd: string;
  sbt: string;
  address: string;
  hamlet: string;
  residence_type: string;
  housing_type: string;
  registration_date: Date;
  created_at: Date;
  updated_at: Date;
}

export interface HouseholdFilters {
  name?: string;
  cccd?: string;
  sbt?: string;
  hamlet?: string;
  address?: string;
}

export class HouseholdModel {
  static async findAll(
    filters: HouseholdFilters,
    page: number = 0,
    limit: number = 20
  ): Promise<{ households: Household[]; totalCount: number }> {
    let query = 'SELECT * FROM households WHERE 1=1';
    const params: any[] = [];

    if (filters.name) {
      query += ' AND head_of_household_name LIKE ?';
      params.push(`%${filters.name}%`);
    }
    if (filters.cccd) {
      query += ' AND cccd LIKE ?';
      params.push(`%${filters.cccd}%`);
    }
    if (filters.sbt) {
      query += ' AND sbt LIKE ?';
      params.push(`%${filters.sbt}%`);
    }
    if (filters.hamlet) {
      query += ' AND hamlet = ?';
      params.push(filters.hamlet);
    }
    if (filters.address) {
      query += ' AND address LIKE ?';
      params.push(`%${filters.address}%`);
    }

    // Get total count
    const countQuery = query.replace('SELECT *', 'SELECT COUNT(*) as count');
    const [countRows] = await pool.query<RowDataPacket[]>(countQuery, params);
    const totalCount = countRows[0].count;

    // Get paginated results
    query += ' ORDER BY registration_date DESC LIMIT ? OFFSET ?';
    params.push(limit, page * limit);

    const [rows] = await pool.query<RowDataPacket[]>(query, params);
    return {
      households: rows as Household[],
      totalCount
    };
  }

  static async findById(id: number): Promise<Household | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM households WHERE id = ?',
      [id]
    );
    return rows.length > 0 ? (rows[0] as Household) : null;
  }

  static async create(data: {
    head_of_household_name: string;
    cccd: string;
    sbt: string;
    address: string;
    hamlet: string;
    residence_type: string;
    housing_type: string;
  }): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO households 
       (head_of_household_name, cccd, sbt, address, hamlet, residence_type, housing_type) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        data.head_of_household_name,
        data.cccd,
        data.sbt,
        data.address,
        data.hamlet,
        data.residence_type,
        data.housing_type
      ]
    );
    return result.insertId;
  }

  static async update(id: number, data: Partial<Household>): Promise<boolean> {
    const fields: string[] = [];
    const values: any[] = [];

    Object.entries(data).forEach(([key, value]) => {
      if (value !== undefined && key !== 'id') {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });

    if (fields.length === 0) return false;

    values.push(id);
    const [result] = await pool.query<ResultSetHeader>(
      `UPDATE households SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows > 0;
  }

  static async delete(id: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM households WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  }
}