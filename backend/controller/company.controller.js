const Company = require("../models/company.model");

const registerCompany = async (req, res) => {
  try {
    const { companyName, description } = req.body;
    if (!companyName || !description) {
      return res.status(400).json({
        message: "Company name and description are required",
        success: false,
      });
    }
    const company = await Company.findOne({ name: companyName });
    if (company) {
      return res.status(400).json({
        message: "You can't register same company",
        success: false,
      });
    }
    const Newcompany = await Company.create({
      name: companyName,
      description,
      userId: req.id,
    });
    return res.status(201).json({
      message: "company register successfully",
      success: true,
      company: Newcompany,
    });
  } catch (error) {
    console.log(error);
  }
};
const getCompany = async (req, res) => {
  try {
    const userId = req.id;
    const companies = await Company.find({ userId });
    if (!companies)
      return res.status(404).json({
        message: "company not found",
        success: "false",
      });
    return res.status(201).json({
      companies,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};
const getCompanyById = async (req, res) => {
  try {
    const companyId = req.params.id;
    const company = await Company.findOne({ _id: companyId });
    if (!company) {
      return res.status(404).json({
        message: "company not found",
        success: "false",
      });
    }
    return res.status(200).json({
      company,
      success: true,
    });
  } catch (error) {
    console.log(error);
  }
};

const updateCompany = async (req, res) => {
  try {
    const { name, description, website, location } = req.body || {};
    const file = req.file;
    const updateData = { name, description, website, location };
    const company = await Company.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });
    if (!company) {
      return res.status(404).json({
        message: "company not found",
        success: false,
      });
    }
    return res.status(200).json({
      message: "Company updated successfully",
      success: true,
      company,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Something went wrong",
      success: false,
    });
  }
};
module.exports = {
  updateCompany,
  getCompanyById,
  getCompany,
  registerCompany,
};
