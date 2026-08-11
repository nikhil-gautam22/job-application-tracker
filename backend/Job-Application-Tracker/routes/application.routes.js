import express from "express";

import {
  createApplication,
  getAllApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  getApplicationCount,
} from "../controllers/application.controller.js";

const router = express.Router();

router.post("/", createApplication);

router.get("/", getAllApplications);

router.get("/count", getApplicationCount);

router.get("/:id", getApplicationById);

router.put("/:id", updateApplication);

router.delete("/:id", deleteApplication);

export default router;