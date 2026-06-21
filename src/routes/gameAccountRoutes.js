const express = require("express");
const authMiddleware = require("../middleware/auth");
const {
  createGameAccount,
  getMyGameAccounts,
} = require("../controllers/gameAccountController");

const router = express.Router();

router.post("/", authMiddleware, createGameAccount);
router.get("/", authMiddleware, getMyGameAccounts);

module.exports = router;
