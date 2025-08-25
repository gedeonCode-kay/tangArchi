import db from "../db.js";

export const Course = {
  async create({ title, description, status = "published" }) {
    return db.run(
      "INSERT INTO courses (title, description, status) VALUES (?,?,?)",
      [title, description, status]
    );
  },

  async findAll() {
    return db.all("SELECT * FROM courses WHERE status='published'");
  },

  async findById(id) {
    return db.get("SELECT * FROM courses WHERE id=?", [id]);
  }
};
