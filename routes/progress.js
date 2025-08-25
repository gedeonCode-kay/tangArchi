import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { Progress } from "../models/Progress.js";

const router = express.Router();

// Sauvegarder la progression d’un module
router.post("/:courseId/modules/:moduleId", authMiddleware, async (req, res) => {
  const { status } = req.body; // in_progress ou completed
  await Progress.save({
    user_id: req.user.id,
    course_id: req.params.courseId,
    module_id: req.params.moduleId,
    status
  });
  res.json({ message: "✅ Progression enregistrée" });
});

// Récupérer progression de l’utilisateur
router.get("/:courseId", authMiddleware, async (req, res) => {
  const progress = await Progress.findByUserAndCourse(req.user.id, req.params.courseId);
  res.json(progress);
});

export default router;
