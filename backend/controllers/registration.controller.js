import mongoose from "mongoose";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

// @desc    Register a student for an event
// @route   POST /api/registrations
export const createRegistration = async (req, res, next) => {
  try {
    const { studentName, rollNumber, email, department, eventId } = req.body;

    if (
      !studentName?.trim() ||
      !rollNumber?.trim() ||
      !email?.trim() ||
      !department?.trim() ||
      !eventId?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "All registration fields are mandatory.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(eventId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID format.",
      });
    }

    // Verify selected event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Selected event does not exist.",
      });
    }

    const normalizedRoll = rollNumber.trim().toUpperCase();

    // Prevent duplicate registration for the same student and event
    const existingRegistration = await Registration.findOne({
      eventId,
      rollNumber: normalizedRoll,
    });
    if (existingRegistration) {
      return res.status(409).json({
        success: false,
        message: `Student with roll number ${normalizedRoll} is already registered for "${event.title}".`,
      });
    }

    // Prevent exceeding event capacity
    const registeredCount = await Registration.countDocuments({ eventId });
    if (registeredCount >= event.maxParticipants) {
      return res.status(400).json({
        success: false,
        message: `Event "${event.title}" has reached its maximum capacity of ${event.maxParticipants} participants.`,
      });
    }

    const registration = await Registration.create({
      studentName: studentName.trim(),
      rollNumber: normalizedRoll,
      email: email.trim().toLowerCase(),
      department: department.trim(),
      eventId,
    });

    const populated = await registration.populate(
      "eventId",
      "title category venue eventDate maxParticipants"
    );

    res.status(201).json({
      success: true,
      message: "Student registered successfully.",
      data: populated,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "This student is already registered for the selected event.",
      });
    }
    next(error);
  }
};

// @desc    Get all registrations with populated event details
// @route   GET /api/registrations
export const getAllRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find()
      .populate("eventId", "title category venue eventDate maxParticipants")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: registrations.length,
      data: registrations,
    });
  } catch (error) {
    next(error);
  }
};
