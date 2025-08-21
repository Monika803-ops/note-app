import mongoose from "mongoose";


const noteSchema = new mongoose.Schema(
{
title: { type: String, required: true, trim: true },
content: { type: String, default: "" }, // HTML from React-Quill
tags: { type: [String], default: [] },
pinned: { type: Boolean, default: false },
archived: { type: Boolean, default: false }
},
{ timestamps: true }
);


// Full‑text search on title + content
noteSchema.index({ title: "text", content: "text" });


export default mongoose.model("Note", noteSchema);