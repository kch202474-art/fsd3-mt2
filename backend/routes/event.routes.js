import express from "express";
import {
  createEvent,
  getAllEvents,
  deleteEvent,
} from "../controllers/event.controller.js";

const router = express.Router();

router.route("/").post(createEvent).get(getAllEvents);
router.route("/:id").delete(deleteEvent);

export default router;
