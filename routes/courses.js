import express from "express";
import { authMiddleware, isAdmin } from "../middleware/authMiddleware.js";
import { Course } from "../models/Course.js";
import { Module } from "../models/Module.js";
import { Video } from "../models/Video.js";

const router = express.Router();

// Admin : créer un cours
router.post("/", authMiddleware, isAdmin, async (req, res) => {
  const { title, description } = req.body;
  const result = await Course.create({ title, description });
  res.json({ message: "✅ Cours créé", courseId: result.lastID });
});

// Admin : ajouter un module
router.post("/:courseId/modules", authMiddleware, isAdmin, async (req, res) => {
  const { title, content } = req.body;
  const result = await Module.create({ course_id: req.params.courseId, title, content });
  res.json({ message: "✅ Module ajouté", moduleId: result.lastID });
});

// Admin : ajouter une vidéo
router.post("/modules/:moduleId/videos", authMiddleware, isAdmin, async (req, res) => {
  const { url } = req.body;
  const result = await Video.create({ module_id: req.params.moduleId, url });
  res.json({ message: "✅ Vidéo ajoutée", videoId: result.lastID });
});

// Étudiant : voir la liste des cours
router.get("/", authMiddleware, async (req, res) => {
  const courses = await Course.findAll();
  res.json(courses);
});

// Étudiant : voir un cours complet avec modules + vidéos
router.get("/:courseId", authMiddleware, async (req, res) => {
  const course = await Course.findById(req.params.courseId);
  if (!course) return res.status(404).json({ error: "Cours non trouvé" });

  const modules = await Module.findByCourse(course.id);
  for (let mod of modules) {
    mod.videos = await Video.findByModule(mod.id);
  }
  res.json({ ...course, modules });
});

export default router;
