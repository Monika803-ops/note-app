// backend/controllers/noteController.js

import Note from "../models/Note.js";

// @desc    Create new note
// @route   POST /api/notes
export const createNote = async (req, res) => {
  try {
    const { title, content, tags = [], category = "General", pinned = false, archived = false } = req.body;

    const note = await Note.create({
      title,
      content,
      tags,
      category,
      pinned,
      archived,
    });

    res.status(201).json(note);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

// @desc    Get all notes with filters, search & pagination
// @route   GET /api/notes
export const getNotes = async (req, res) => {
  try {
    const { search, tags, category, archived, pinned, page = 1, limit = 12, sortBy = "createdAt", order = "desc" } = req.query;

    const filter = {};

    // Search by title or content
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    // Filter by tags
    if (tags) {
      const arr = Array.isArray(tags)
        ? tags
        : tags.split(",").map((t) => t.trim()).filter(Boolean);
      filter.tags = { $all: arr };
    }

    // Filter by category
    if (category) filter.category = category;

    // Filter by archived
    if (archived === "true") filter.archived = true;
    if (archived === "false") filter.archived = false;

    // Filter by pinned
    if (pinned === "true") filter.pinned = true;
    if (pinned === "false") filter.pinned = false;

    // Sorting
    const sort = { [sortBy]: order === "asc" ? 1 : -1 };

    // Pagination
    const pageNum = Number(page) || 1;
    const limitNum = Math.min(Number(limit) || 12, 100);
    const skip = (pageNum - 1) * limitNum;

    const [items, total] = await Promise.all([
      Note.find(filter).sort(sort).skip(skip).limit(limitNum),
      Note.countDocuments(filter),
    ]);

    res.json({ items, total, page: pageNum, pages: Math.ceil(total / limitNum) });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// @desc    Get note by ID
// @route   GET /api/notes/:id
export const getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

// @desc    Update note
// @route   PUT /api/notes/:id
export const updateNote = async (req, res) => {
  try {
    const { title, content, tags, category, pinned, archived } = req.body;

    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content, tags, category, pinned, archived },
      { new: true }
    );

    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

// @desc    Delete note
// @route   DELETE /api/notes/:id
export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json({ message: "Deleted", id: req.params.id });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

// @desc    Bulk archive notes
// @route   PATCH /api/notes/bulk-archive
export const bulkArchive = async (req, res) => {
  try {
    const { ids = [], archived = true } = req.body;
    const r = await Note.updateMany({ _id: { $in: ids } }, { $set: { archived } });
    res.json({ matched: r.matchedCount, modified: r.modifiedCount });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};
