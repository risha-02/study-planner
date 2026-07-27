const Subject = require("../models/subject.model");
const Task = require("../models/task.model");
const StudySession = require("../models/studySession.model");
const Exam = require("../models/exam.model");
const Note = require("../models/note.model");

const getDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    const [
      totalSubjects,
      totalTasks,
      completedTasks,
      pendingTasks,
      totalSessions,
      subjects,
      upcomingExams,
      recentTasks,
      recentNotes,
      sessions,
      recentSessions,
    ] = await Promise.all([
      Subject.countDocuments({ user: userId }),

      Task.countDocuments({ user: userId }),

      Task.countDocuments({
        user: userId,
        status: "Completed",
      }),

      Task.countDocuments({
        user: userId,
        status: { $ne: "Completed" },
      }),

      StudySession.countDocuments({ user: userId }),

      Subject.find({ user: userId }),

      Exam.find({
        user: userId,
        examDate: { $gte: new Date() },
      })
        .sort({ examDate: 1 })
        .limit(5)
        .populate("subject", "name color"),

      Task.find({ user: userId })
        .sort({ createdAt: -1 })
        .limit(5)
        .populate("subject", "name color"),

      Note.find({ user: userId })
        .sort({ createdAt: -1 })
        .limit(5)
        .populate("subject", "name color"),

      StudySession.find({ user: userId }),

      StudySession.find({ user: userId })
        .sort({ createdAt: -1 })
        .limit(5)
        .populate("subject", "name color"),
    ]);

    const totalStudyMinutes = sessions.reduce(
      (sum, session) => sum + session.duration,
      0
    );

    res.status(200).json({
      success: true,

      stats: {
        totalSubjects,
        totalTasks,
        completedTasks,
        pendingTasks,
        totalSessions,
        totalStudyHours: (totalStudyMinutes / 60).toFixed(1),
      },

      subjects,
      upcomingExams,
      recentTasks,
      recentNotes,
      recentSessions,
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
  getDashboard,
};