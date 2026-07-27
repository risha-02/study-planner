const StudySession = require("../models/studySession.model");

// Create Study Session
const createStudySession = async (req, res) => {
  try {
    const {
      subject,
      topic,
      date,
      startTime,
      endTime,
      duration,
      notes,
    } = req.body;

    const session = await StudySession.create({
      user: req.user.id,
      subject,
      topic,
      date,
      startTime,
      endTime,
      duration,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Study session created successfully",
      session,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get Study Sessions
const getStudySessions = async (req, res) => {
  try {
    const sessions = await StudySession.find({
      user: req.user.id,
    })
      .populate("subject", "name color")
      .sort({ date: 1 });

    res.status(200).json({
      success: true,
      sessions,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


const updateStudySession = async (req, res) => {
  try {
    const { id } = req.params;

    const session = await StudySession.findOne({
      _id: id,
      user: req.user.id,
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Study session not found",
      });
    }

    const {
      subject,
      topic,
      date,
      startTime,
      endTime,
      duration,
      notes,
    } = req.body;

    session.subject = subject ?? session.subject;
    session.topic = topic ?? session.topic;
    session.date = date ?? session.date;
    session.startTime = startTime ?? session.startTime;
    session.endTime = endTime ?? session.endTime;
    session.duration = duration ?? session.duration;
    session.notes = notes ?? session.notes;

    await session.save();

    res.status(200).json({
      success: true,
      message: "Study session updated successfully",
      session,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


const deleteStudySession = async (req, res) => {
  try {
    const { id } = req.params;

    const session = await StudySession.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Study session not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Study session deleted successfully",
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
  createStudySession,
  getStudySessions,
  updateStudySession,
  deleteStudySession,
};