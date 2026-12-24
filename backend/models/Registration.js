import mongoose from "mongoose";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const registrationSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required"],
      trim: true,
      uppercase: true,
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      trim: true,
      lowercase: true,
      match: [emailRegex, "Please enter a valid email address"],
    },
    department: {
      type: String,
      required: [true, "Department is required"],
      trim: true,
    },
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event selection is required"],
    },
  },
  {
    timestamps: true,
    collection: "registrations",
  }
);

// Prevent the same student from registering twice for the same event
registrationSchema.index({ eventId: 1, rollNumber: 1 }, { unique: true });

const Registration = mongoose.model("Registration", registrationSchema);

export default Registration;
