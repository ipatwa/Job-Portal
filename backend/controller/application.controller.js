const Application = require("../models/application.model.js");
const Job = require("../models/job.model.js");
const applyJob = async (req, res) => {
  try {
    const userid = req.id;
    const jobid = req.params.id;
    if (!jobid) {
      return res.status(400).json({
        message: "job id is required",
        success: true,
      });
    }
    //check if the user is already applied for job
    const existingApplication = await Application.findOne({
      job: jobid,
      applicant: userid,
    });
    if (existingApplication) {
      return res.status(400).json({
        message: "you have already applied for this job",
        success: false,
      });
    }
    //check if the job exist
    const job = await Job.findById(jobid);
    if (!job) {
      return res.status(404).json({
        message: "Job not found ",
        success: false,
      });
    }
    // create a new application
    const newApplications = await Application.create({
      job: jobid,
      applicant: req.id,
    });
    job.applications.push(newApplications._id);
    await job.save();
    return res.status(201).json({
      message: "job application successful",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};
const getAppliedJob = async (req, res) => {
  try {
    const userid = req.id;
    const application = await Application.findOne({ applicant: userid })
      .sort({ createdAt: -1 })
      .populate({
        path: "job",
        options: { sort: { createdAt: 1 } },
        populate: {
          path: "company",
          option: { sort: { createdAt: -1 } },
        },
      });
    if (!application) {
      return res.status(404).json({
        message: "No Applications",
        success: true,
      });
    }
    return res.status(200).json({
      application,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};
const getApplicants = async (req, res) => {
  try {
    const JobId = req.params.id;
    const job = await Job.findById(JobId).populate({
      path: "applications",
      options: { sort: { createdAt: -1 } },
      populate: "applicants",
    });
    if (!job) {
      return res.status(404).json({
        message: "Job not found",
        success: false,
      });
    }
    return res.status(200).json({
      job,
      success: true,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server error",
      success: false,
    });
  }
};
const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const applicationId = req.params.id;

    if (!status) {
      return res.status(400).json({
        message: "status is required",
        success: false,
      });
    }

    // find application
    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(400).json({
        message: "application not found",
        success: false,
      });
    }

    // update status
    application.status = status.toLowerCase();

    await application.save();

    return res.status(200).json({
      message: "Updated status successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};
module.exports = {
  applyJob,
  getAppliedJob,
  getApplicants,
  updateStatus,
};
