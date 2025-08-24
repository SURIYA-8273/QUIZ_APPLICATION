import { AppError } from "../middlewares/errorHandler.js";
import STATUS_CODES from "../utils/statusCodes.js";
import db from "../config/db.js";

export class CategoryService {
  static async getAll() {
    const [rows] = await db.query<any>(
      "SELECT * FROM categories where parent_id = NULL"
    );
    return rows;
  }

  static async getById(id: number) {
    const [rows] = await db.query<any>(
      "SELECT * FROM categories WHERE parent_id = ?",
      [id]
    );
    if (!rows.length)
      throw new AppError("Resouces not found", STATUS_CODES.NOT_FOUND);
    return rows[0];
  }

  static async create(category: {
    name: string;
    parent_id?: number;
    is_last?: boolean;
  }) {
    const { name, parent_id, is_last = false } = category;

    if (parent_id) {
      const [parentRows] = await db.query<any>(
        "SELECT * FROM categories WHERE id = ?",
        [parent_id]
      );
      if (!parentRows.length)
        throw new AppError("Resouces not found", STATUS_CODES.NOT_FOUND);
    }

    const [result] = await db.query(
      "INSERT INTO categories (name, parent_id, is_last) VALUES (?, ?, ?)",
      [name, parent_id || null, is_last]
    );
    return { id: (result as any).insertId, name, parent_id, is_last };
  }

  // static async update(id: number, data: { name?: string; parent_id?: number; is_last?: boolean }) {
  //   const category = await this.getById(id);

  //   if (data.parent_id) {
  //     const [parentRows] = await db.query('SELECT * FROM categories WHERE id = ?', [data.parent_id]);
  //     if (!parentRows.length) throw new AppError(MESSAGES.NOT_FOUND, STATUS_CODES.NOT_FOUND);
  //   }

  //   await db.query(
  //     'UPDATE categories SET name = COALESCE(?, name), parent_id = COALESCE(?, parent_id), is_last = COALESCE(?, is_last) WHERE id = ?',
  //     [data.name, data.parent_id, data.is_last, id]
  //   );

  //   return this.getById(id);
  // }

  // static async delete(id: number) {
  //   await this.getById(id); // check exists
  //   await db.query('DELETE FROM categories WHERE id = ?', [id]);
  //   return { message: 'Category deleted successfully' };
  // }
}
