const express = require("express");
const {
  applyJob,
  getAppliedJob,
  getApplicants,
  updateStatus,
} = require("../controller/application.controller");
const { isAuthentication } = require("../middleware/isAuthentication");
const router = express.Router();

router.route("/apply/:id").post(isAuthentication, applyJob);
router.route("/get").get(isAuthentication, getAppliedJob);
router.route("/:id/applicants").get(isAuthentication, getApplicants);
router.route("/status/:id/update").post(isAuthentication, updateStatus);
module.exports = router;
