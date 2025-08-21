// backend/routes/noteRoutes.js

import { Router } from "express";
import {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
  bulkArchive
} from "../controllers/noteController.js";

const router = Router();

// Create a new note & get all notes
router.route("/").post(createNote).get(getNotes);

// Bulk archive/unarchive notes
router.route("/bulk-archive").patch(bulkArchive);

// Get, update, delete a single note by ID
router.route("/:id").get(getNoteById).put(updateNote).delete(deleteNote);

export default router;
