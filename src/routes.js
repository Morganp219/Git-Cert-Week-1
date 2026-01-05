const express = require("express");
const { formatMessage } = require("./utils");

const router = express.Router();

// Health check
router.get("/health", (req, res) => {
  res.json({ ok: true });
});

router.get("/time", (req, res) => {
  res.json({ now: new Date().toISOString() });
});

// Welcome route
router.get("/", (req, res) => {
  res.json({ message: formatMessage("Welcome to GitFlow Demo API") });
});

module.exports = router;
