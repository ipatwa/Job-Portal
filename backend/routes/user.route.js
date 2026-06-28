const express = require("express");
const {
  register,
  login,
  logout,
  updateProfile,
} = require("../controller/user.controller");

const { isAuthentication } = require("../middleware/isAuthentication");
const upload = require("../middleware/multer"); // Add this line

const router = express.Router();

router.route("/register").post(upload.single("file"), register); // Change this line
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/profile/update").post(isAuthentication, updateProfile);

module.exports = router;
