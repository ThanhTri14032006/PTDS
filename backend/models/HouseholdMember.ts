import { pool } from '../config/database';
import type { RowDataPacket, ResultSetHeader } from 'mysql2';

export interface HouseholdMember {
  id: number;
  household_id: number;
  name: string;
  cccd: string;
  relationship: string;
  is_head: boolean;
  gender: string;
  date_of_birth: Date;
  ethnicity: string;
  occupation: string;
  phone_number: string;
  permanent_address: string;
  current_address: string;
  residence_status: string;
  residence_duration: string;
  created_at: Date;
  updated_at: Date;
}

export class HouseholdMemberModel {
  static async findByHouseholdId(householdId: number): Promise<HouseholdMember[]> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM household_members WHERE household_id = ? ORDER BY is_head DESC, id ASC',
      [householdId]
    );
    return rows as HouseholdMember[];
  }

  static async findById(id: number): Promise<HouseholdMember | null> {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM household_members WHERE id = ?',
      [id]
    );
    return rows.length > 0 ? (rows[0] as HouseholdMember) : null;
  }

  static async create(data: {
    household_id: number;
    name: string;
    cccd: string;
    relationship: string;
    is_head: boolean;
    gender: string;
    date_of_birth: Date;
    ethnicity: string;
    occupation: string;
    phone_number: string;
    permanent_address: string;
    current_address: string;
    residence_status: string;
    residence_duration?: string;
  }): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO household_members 
       (household_id, name, cccd, relationship, is_head, gender, date_of_birth, 
        ethnicity, occupation, phone_number, permanent_address, current_address, 
        residence_status, residence_duration) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.household_id,
        data.name,
        data.cccd,
        data.relationship,
        data.is_head,
        data.gender,
        data.date_of_birth,
        data.ethnicity,
        data.occupation,
        data.phone_number,
        data.permanent_address,
        data.current_address,
        data.residence_status,
        data.residence_duration || ''
      ]
    );
    return result.insertId;
  }

  static async update(id: number, data: Partial<HouseholdMember>): Promise<boolean> {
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
      `UPDATE household_members SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows > 0;
  }

  static async delete(id: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM household_members WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  }
}