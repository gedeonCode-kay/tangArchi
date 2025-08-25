import db from "../db.js";

export const Module = {
  async create({ course_id, title, content }) {
    return db.run(
      "INSERT INTO modules (course_id, title, content) VALUES (?,?,?)",
      [course_id, title, content]
    );
  },

  async findByCourse(course_id) {
    return db.all("SELECT * FROM modules WHERE course_id=?", [course_id]);
  }
};
