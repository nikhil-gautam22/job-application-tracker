import mongoose from "mongoose";
import { Application } from "../models/application.model.js";

// CREATE APPLICATION
const createApplication = async (req, res) => {
  try {
    const {
      companyName,
      jobTitle,
      location,
      jobType,
      jobUrl,
      appliedDate,
      salary,
      status,
      notes,
    } = req.body;

    if (!companyName || !jobTitle || !appliedDate || !status) {
      return res.status(400).json({
        message: "Required fields are missing",
      });
    }

    const application = await Application.create({
      companyName,
      jobTitle,
      location,
      jobType,
      jobUrl,
      appliedDate,
      salary,
      status,
      notes,
    });

    return res.status(201).json(application);
  } catch (error) {
    console.error("Create application error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// GET ALL APPLICATIONS
const getAllApplications = async (req, res) => {
  try {
    const { search, status, jobType } = req.query;

    const filter = {};

    if (search) {
      const escapedSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        {
          companyName: {
            $regex: escapedSearch,
            $options: "i",
          },
        },
        {
          jobTitle: {
            $regex: escapedSearch,
            $options: "i",
          },
        },
      ];
    }

    if (status) {
      filter.status = status;
    }

    if (jobType) {
      filter.jobType = jobType;
    }

    const applications = await Application.find(filter).sort({
      createdAt: -1,
    });

    return res.status(200).json(applications);
  } catch (error) {
    console.error("Get applications error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// GET SINGLE APPLICATION
const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid application ID",
      });
    }

    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    return res.status(200).json(application);
  } catch (error) {
    console.error("Get application error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// UPDATE APPLICATION
const updateApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid application ID",
      });
    }

    const application = await Application.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    return res.status(200).json(application);
  } catch (error) {
    console.error("Update application error:", error);

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

// DELETE APPLICATION
const deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid application ID",
      });
    }

    const application = await Application.findByIdAndDelete(id);

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    return res.status(200).json({
      message: "Application deleted successfully",
    });
  } catch (error) {
    console.error("Delete application error:", error);

    return res.status(500).json({
      message: "Something went wrong",
    });
  }
};

// APPLICATION COUNT
const getApplicationCount = async (req, res) => {
  try {
    const total = await Application.countDocuments();

    const saved = await Application.countDocuments({
      status: "Saved",
    });

    const applied = await Application.countDocuments({
      status: "Applied",
    });

    const screening = await Application.countDocuments({
      status: "Screening",
    });

    const interview = await Application.countDocuments({
      status: "Interview",
    });

    const offer = await Application.countDocuments({
      status: "Offer",
    });

    const rejected = await Application.countDocuments({
      status: "Rejected",
    });

    const withdrawn = await Application.countDocuments({
      status: "Withdrawn",
    });

    return res.status(200).json({
      total,
      saved,
      applied,
      screening,
      interview,
      offer,
      rejected,
      withdrawn,
    });
  } catch (error) {
    console.error("Application count error:", error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export {
  createApplication,
  getAllApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  getApplicationCount,
};

