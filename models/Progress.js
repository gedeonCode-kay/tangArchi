import db from "../db.js";

export const Progress = {
  async save({ user_id, course_id, module_id, status }) {
    return db.run(
      "INSERT INTO progress (user_id, course_id, module_id, status) VALUES (?,?,?,?)",
      [user_id, course_id, module_id, status]
    );
  },

  async findByUserAndCourse(user_id, course_id) {
    return db.all(
      "SELECT * FROM progress WHERE user_id=? AND course_id=?",
      [user_id, course_id]
    );
  }
};
