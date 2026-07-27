const Exam = require("../models/exam.model");

// Create Exam
const createExam = async (req, res) => {
  try {
    const {
      subject,
      examName,
      examDate,
      examTime,
      location,
      totalMarks,
      notes,
    } = req.body;

    const exam = await Exam.create({
      user: req.user.id,
      subject,
      examName,
      examDate,
      examTime,
      location,
      totalMarks,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Exam created successfully",
      exam,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get Exams
const getExams = async (req, res) => {
  try {
    const exams = await Exam.find({
      user: req.user.id,
    })
      .populate("subject", "name color")
      .sort({ examDate: 1 });

    res.status(200).json({
      success: true,
      exams,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Update Exam
const updateExam = async (req, res) => {
  try {
    const { id } = req.params;

    const exam = await Exam.findOne({
      _id: id,
      user: req.user.id,
    });

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }

    const {
      subject,
      examName,
      examDate,
      examTime,
      location,
      totalMarks,
      notes,
    } = req.body;

    exam.subject = subject ?? exam.subject;
    exam.examName = examName ?? exam.examName;
    exam.examDate = examDate ?? exam.examDate;
    exam.examTime = examTime ?? exam.examTime;
    exam.location = location ?? exam.location;
    exam.totalMarks = totalMarks ?? exam.totalMarks;
    exam.notes = notes ?? exam.notes;

    await exam.save();

    res.status(200).json({
      success: true,
      message: "Exam updated successfully",
      exam,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


// Delete Exam
const deleteExam = async (req, res) => {
  try {
    const { id } = req.params;

    const exam = await Exam.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Exam deleted successfully",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


// Upcoming Exams
const getUpcomingExams = async (req, res) => {
  try {
    const today = new Date();

    const exams = await Exam.find({
      user: req.user.id,
      examDate: { $gte: today },
    })
      .populate("subject", "name color")
      .sort({ examDate: 1 });

    res.status(200).json({
      success: true,
      exams,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createExam,
  getExams,
  updateExam,
  deleteExam,
  getUpcomingExams,
};