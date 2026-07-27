const Note = require("../models/note.model");

// Create Note
const createNote = async (req, res) => {
  try {
    const { subject, title, content, tags } = req.body;

    const note = await Note.create({
      user: req.user.id,
      subject,
      title,
      content,
      tags,
    });

    res.status(201).json({
      success: true,
      message: "Note created successfully",
      note,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get Notes
const getNotes = async (req, res) => {
  try {
    const { search } = req.query;

    const filter = {
      user: req.user.id,
    };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }

    const notes = await Note.find(filter)
      .populate("subject", "name color")
      .sort({ pinned: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      notes,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Update Note
const updateNote = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await Note.findOne({
      _id: id,
      user: req.user.id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    const { subject, title, content, tags, pinned } = req.body;

    note.subject = subject ?? note.subject;
    note.title = title ?? note.title;
    note.content = content ?? note.content;
    note.tags = tags ?? note.tags;
    note.pinned = pinned ?? note.pinned;

    await note.save();

    res.status(200).json({
      success: true,
      message: "Note updated successfully",
      note,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Delete Note
const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await Note.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


// Pin / Unpin Note
const togglePinNote = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await Note.findOne({
      _id: id,
      user: req.user.id,
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    note.pinned = !note.pinned;

    await note.save();

    res.status(200).json({
      success: true,
      message: note.pinned ? "Note pinned" : "Note unpinned",
      note,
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
  createNote,
  getNotes,
  updateNote,
  deleteNote,
  togglePinNote,
};