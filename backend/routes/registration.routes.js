import express from "express";
import {
  createRegistration,
  getAllRegistrations,
} from "../controllers/registration.controller.js";

const router = express.Router();

router.route("/").post(createRegistration).get(getAllRegistrations);

export default router;
