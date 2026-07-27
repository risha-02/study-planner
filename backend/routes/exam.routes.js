const express = require("express");

const {
  createExam,
  getExams,
  updateExam,
  deleteExam,
  getUpcomingExams,
} = require("../controllers/exam.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.post("/", authMiddleware, createExam);
router.get("/", authMiddleware, getExams);
router.get("/upcoming", authMiddleware, getUpcomingExams);
router.put("/:id", authMiddleware, updateExam);
router.delete("/:id", authMiddleware, deleteExam);

module.exports = router;