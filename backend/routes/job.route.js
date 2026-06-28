const express = require("express");
const {
  postJob,
  getAllJob,
  getAdminJob,
  getJobById,
} = require("../controller/job.controller");
const { isAuthentication } = require("../middleware/isAuthentication");
const router = express.Router();

router.route("/post").post(isAuthentication, postJob);
router.route("/get").get(isAuthentication, getAllJob);
router.route("/getAdminJob").get(isAuthentication, getAdminJob);
router.route("/get/:id").get(isAuthentication, getJobById);
module.exports = router;
