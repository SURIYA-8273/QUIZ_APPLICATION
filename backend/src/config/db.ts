import mysql from "mysql2/promise.js";


const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "bytebuddy8273",
  database: process.env.DB_NAME || "quiz_app",
  // waitForConnections: true,
  // connectionLimit: 10,
  // queueLimit: 0,
});

async function testConnection() {
  try {
    const connection = await db.getConnection();
    console.log("✅ MySQL connected");
    connection.release();
  } catch (err) {
    console.error("❌ MySQL connection failed:", err);
    process.exit(1);
  }
}

testConnection();

export default db;
