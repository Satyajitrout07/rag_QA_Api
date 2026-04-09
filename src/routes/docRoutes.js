import express from "express";
import Doc from "../models/doc.js";

const router = express.Router();

// ✅ GET ALL DOCS
router.get("/", async (req, res) => {
  const docs = await Doc.find();
  res.json(docs);
});

// ✅ ADD THIS (IMPORTANT 🔥)
router.post("/", async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    const newDoc = await Doc.create({
      title,
      content,
      tags,
    });

    res.json(newDoc);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
