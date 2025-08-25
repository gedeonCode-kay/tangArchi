import db from "../db.js";

export const User = {
  async create({ name, email, password, role = "student" }) {
    return db.run(
      "INSERT INTO users (name, email, password, role) VALUES (?,?,?,?)",
      [name, email, password, role]
    );
  },

  async findByEmail(email) {
    return db.get("SELECT * FROM users WHERE email = ?", [email]);
  },

  async findById(id) {
    return db.get("SELECT * FROM users WHERE id = ?", [id]);
  }
};
