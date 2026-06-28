const express = require("express");
const {
  updateCompany,
  getCompanyById,
  getCompany,
  registerCompany,
} = require("../controller/company.controller");
const { isAuthentication } = require("../middleware/isAuthentication");
const router = express.Router();

router.route("/register").post(isAuthentication, registerCompany);
router.route("/get").get(isAuthentication, getCompany);
router.route("/get/:id").get(isAuthentication, getCompanyById);
router.route("/update/:id").put(isAuthentication, updateCompany);
module.exports = router;
