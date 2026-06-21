const express = require("express");
const authMiddleware = require("../middleware/auth");
const { createMatch, getMatches } = require("../controllers/matchController");

const router = express.Router();

router.post("/", authMiddleware, createMatch);
router.get("/:gameAccountId", authMiddleware, getMatches);

module.exports = router;
