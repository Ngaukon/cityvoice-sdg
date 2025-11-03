const express = require("express");
const { createIssue, getIssues, getIssue, addComment, voteIssue } = require("../controller/issue.controller.js");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createIssue);  // ✅ user must be logged in
router.get("/", getIssues);
router.get("/:id", getIssue);
router.post("/:id/comment", protect, addComment);
router.post("/:id/vote", protect, voteIssue);

module.exports = router;
