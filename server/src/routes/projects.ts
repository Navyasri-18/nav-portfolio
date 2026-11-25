import { Router } from "express";
import Project from "../models/Project";

const router = Router();

// GET /api/projects — returns projects from DB, sorted by `order`.
// If the collection is empty (e.g. fresh deploy before seeding), returns an empty array;
// the frontend already has static fallback data in src/data/portfolio.ts.
router.get("/", async (_req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1 });
    res.json(projects);
  } catch (err) {
    console.error("Failed to fetch projects:", err);
    res.status(500).json({ message: "Failed to fetch projects." });
  }
});

export default router;
