import express from "express";
import authRoutes from "./routes/auth.js";
import courseRoutes from "./routes/courses.js";
import progressRoutes from "./routes/progress.js";
import db from "./db.js";
import bcrypt from "bcryptjs";

const app = express();
app.use(express.json());

// Routes
app.use("/auth", authRoutes);
app.use("/courses", courseRoutes);
app.use("/progress", progressRoutes);

// Création d’un admin par défaut
const hashedPassword = await bcrypt.hash("admin123", 10);
await db.run(`INSERT OR IGNORE INTO users (id,name,email,password,role) 
              VALUES (1,'Admin','admin@example.com',?, 'admin')`, [hashedPassword]);

app.listen(3000, () => console.log("🚀 Serveur démarré sur http://localhost:3000"));
