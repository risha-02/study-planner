const express = require("express");

const {
  createStudySession,
  getStudySessions,
  updateStudySession,
  deleteStudySession,
} = require("../controllers/studySession.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/", authMiddleware, createStudySession);
router.get("/", authMiddleware, getStudySessions);
router.put("/:id", authMiddleware, updateStudySession);
router.delete("/:id", authMiddleware, deleteStudySession);

module.exports = router;