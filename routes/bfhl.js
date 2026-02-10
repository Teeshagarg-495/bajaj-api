const express = require("express");
const router = express.Router();
const { fibonacci, isPrime, lcm, hcf } = require("../utils/math");
const { askAI } = require("../utils/ai");

router.post("/", async (req, res) => {
  try {
    const body = req.body;
    const keys = Object.keys(body);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        error: "Exactly one key is required"
      });
    }

    const key = keys[0];
    let data;

    switch (key) {
      case "fibonacci":
        data = fibonacci(body[key]);
        break;

      case "prime":
        if (!Array.isArray(body[key])) throw new Error("Invalid prime input");
        data = body[key].filter(isPrime);
        break;

      case "lcm":
        data = lcm(body[key]);
        break;

      case "hcf":
        data = hcf(body[key]);
        break;

      case "AI":
        data = await askAI(body[key], process.env.GEMINI_API_KEY);
        break;

      default:
        return res.status(400).json({
          is_success: false,
          error: "Invalid key"
        });
    }

    return res.status(200).json({
      is_success: true,
      official_email: process.env.OFFICIAL_EMAIL,
      data
    });

  } catch (err) {
    return res.status(500).json({
      is_success: false,
      error: err.message
    });
  }
});

module.exports = router;