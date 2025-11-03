const Issue = require("../models/issues.model.js");

const createIssue = async (req, res) => {
  try {
    const { title, description, category, location, imageUrl } = req.body;

    if (!title || !description) {
      return res
        .status(400)
        .json({ message: "Title and description required" });
    }

    const issue = await Issue.create({
      title,
      description,
      category,
      location,
      imageUrl,
      createdBy: req.user ? req.user.id : null, // from token later
    });

    res.status(201).json({
      message: "Issue created successfully",
      issue,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getIssues = async (req, res) => {
  try {
    const issues = await Issue.find().populate("createdBy", "name email role");
    res.status(200).json(issues);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id)
      .populate("createdBy", "name email")
      .populate("comments.user", "name");
    if (!issue) return res.status(404).json({ message: "Issue not found" });

    res.status(200).json(issue);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addComment = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text)
      return res.status(400).json({ message: "Comment text required" });

    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: "Issue not found" });

    issue.comments.push({
      user: req.user.id,
      text,
      date: new Date(),
    });

    await issue.save();
    res.status(201).json({ message: "Comment added", issue });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const voteIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: "Issue not found" });

    issue.votes += 1;
    await issue.save();

    res.status(200).json({ message: "Vote added", votes: issue.votes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createIssue,
  getIssues,
  getIssue,
  addComment,
  voteIssue,
};
