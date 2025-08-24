import db from "../config/db.js";
import { AppError } from "../middlewares/errorHandler.js";
import STATUS_CODES from "../utils/statusCodes.js";
import { generateToken } from "../utils/tokenManager.js";
import { comparePassword, hashPassword } from "../utils/passwordManager.js";

class AuthService {
  static async register(user: {
    name: string;
    email: string;
    password: string;
    role: "teacher" | "student";
  }) {
    const { name, email, password, role } = user;

    const [existing] = await db.query<any[]>(
      "SELECT * FROM users WHERE email=?",
      [email]
    );

    if (existing.length)
      throw new AppError("Email already registered", STATUS_CODES.BAD_REQUEST);

    const hash = await hashPassword(password, 10);

    const [result] = await db.query<any>(
      "INSERT INTO users (name,email,password_hash,role) VALUES (?,?,?,?)",
      [name, email, hash, role]
    );

    const userId = result.insertId;

    if (role === "teacher") {
      await db.query(
        "INSERT INTO teachers (user_id, school_id, qualification, experience_years) VALUES (?,?,?,?)",
        [userId, 1, "B.Ed", 0]
      );
    }
    if (role === "student") {
      await db.query(
        "INSERT INTO students (id, class_id, section_id) VALUES (?,?,?)",
        [userId, 1, null]
      );
    }
    const token = generateToken(userId, user.role);

    return { token };
  }

  static async login(email: string, password: string) {
    const [rows] = await db.query<any[]>("SELECT * FROM users WHERE email=?", [
      email,
    ]);

    if (!rows.length)
      throw new AppError(
        "Invalid email or password",
        STATUS_CODES.UNAUTHORIZED
      );

    const user = rows[0];

    const match = await comparePassword(password, user.password_hash);

    if (!match)
      throw new AppError(
        "Invalid email or password",
        STATUS_CODES.UNAUTHORIZED
      );

    const token = generateToken(user.id, user.role);

    return { token };
  }
}

export default AuthService;
