const express = require("express");
const authMiddleware = require("../middleware/auth");
const {
  createMatch,
  getMatches,
  getStats,
} = require("../controllers/matchController");

const router = express.Router();

router.post("/", authMiddleware, createMatch);
router.get("/:gameAccountId", authMiddleware, getMatches);
router.get("/:gameAccountId/stats", authMiddleware, getStats);

module.exports = router;
