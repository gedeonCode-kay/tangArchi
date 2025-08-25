import db from "../db.js";

export const Video = {
  async create({ module_id, url }) {
    return db.run(
      "INSERT INTO videos (module_id, url) VALUES (?,?)",
      [module_id, url]
    );
  },

  async findByModule(module_id) {
    return db.all("SELECT * FROM videos WHERE module_id=?", [module_id]);
  }
};
