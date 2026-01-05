const express = require("express");
const { formatMessage } = require("./utils");

const router = express.Router();

// Health check
router.get("/health", (req, res) => {
  res.json({ ok: true });
});

router.get("/echo", (req, res) => {
  const msg = (req.query.msg ?? "").toString().trim();
  if (!msg) {
    return res.status(400).json({ error: "Missing msg query param" });
  }
  res.json({ status: 200, echo: msg });
});


// Welcome route
router.get("/", (req, res) => {
  res.json({ message: formatMessage("Welcome to GitFlow Demo API") });
});

module.exports = router;
