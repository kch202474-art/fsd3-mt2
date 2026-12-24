import mongoose from "mongoose";
import Event from "../models/Event.js";
import Registration from "../models/Registration.js";

// @desc    Add a new event
// @route   POST /api/events
export const createEvent = async (req, res, next) => {
  try {
    const { title, description, category, venue, eventDate, maxParticipants } =
      req.body;

    if (
      !title?.trim() ||
      !description?.trim() ||
      !category?.trim() ||
      !venue?.trim() ||
      !eventDate ||
      maxParticipants === undefined ||
      maxParticipants === null ||
      maxParticipants === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "All event fields are mandatory.",
      });
    }

    const parsedMax = Number(maxParticipants);
    if (!Number.isInteger(parsedMax) || parsedMax < 1) {
      return res.status(400).json({
        success: false,
        message: "Maximum participants must be a positive whole number.",
      });
    }

    const parsedDate = new Date(eventDate);
    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid event date.",
      });
    }

    const event = await Event.create({
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      venue: venue.trim(),
      eventDate: parsedDate,
      maxParticipants: parsedMax,
    });

    res.status(201).json({
      success: true,
      message: "Event created successfully.",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all events (supports optional ?search= title filter)
// @route   GET /api/events
export const getAllEvents = async (req, res, next) => {
  try {
    const { search } = req.query;
    const filter = {};

    if (search && typeof search === "string" && search.trim()) {
      const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.title = { $regex: escapedSearch, $options: "i" };
    }

    const events = await Event.find(filter).sort({ eventDate: 1, createdAt: -1 });

    // Attach registration counts for UI display
    const counts = await Registration.aggregate([
      { $group: { _id: "$eventId", count: { $sum: 1 } } },
    ]);
    const countMap = new Map(counts.map((c) => [c._id.toString(), c.count]));

    const data = events.map((event) => ({
      ...event.toObject(),
      registeredCount: countMap.get(event._id.toString()) || 0,
    }));

    res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an event by ID (and remove its registrations)
// @route   DELETE /api/events/:id
export const deleteEvent = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid event ID format.",
      });
    }

    const event = await Event.findByIdAndDelete(id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    // Remove registrations linked to the deleted event
    await Registration.deleteMany({ eventId: id });

    res.status(200).json({
      success: true,
      message: "Event deleted successfully.",
      data: event,
    });
  } catch (error) {
    next(error);
  }
};
