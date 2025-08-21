import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api/notes" });

// Get all notes
export const getNotes = (params = {}) => API.get("/", { params });

// Get note by ID
export const getNoteById = (id) => API.get(`/${id}`);

// Create note
export const createNote = (data) => API.post("/", data);

// Update note
export const updateNote = (id, data) => API.put(`/${id}`, data);

// Delete note
export const deleteNote = (id) => API.delete(`/${id}`);
