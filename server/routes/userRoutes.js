const express = require("express");
const router = express.Router();

const { signupUser, loginUser } = require("../controllers/userController");
const protect = require("../middleware/authMiddleware");

// signup route
router.post("/signup", signupUser);

// login route
router.post("/login", loginUser);

// protected route
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user
  });
});

module.exports = router;