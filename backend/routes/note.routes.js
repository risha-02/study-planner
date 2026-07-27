const express = require("express");

const {
  createNote,
  getNotes,
  updateNote,
  deleteNote,
  togglePinNote,
} = require("../controllers/note.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/", authMiddleware, createNote);
router.get("/", authMiddleware, getNotes);
router.put("/:id", authMiddleware, updateNote);
router.patch("/:id/pin", authMiddleware, togglePinNote);
router.delete("/:id", authMiddleware, deleteNote);

module.exports = router;