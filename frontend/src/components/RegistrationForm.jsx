import { useState } from "react";

const INITIAL_FORM = {
  studentName: "",
  rollNumber: "",
  email: "",
  department: "",
  eventId: "",
};

const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const RegistrationForm = ({ events, onRegister, submitting }) => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
    if (success) setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !formData.studentName.trim() ||
      !formData.rollNumber.trim() ||
      !formData.email.trim() ||
      !formData.department.trim() ||
      !formData.eventId
    ) {
      setError("All fields are mandatory. Please complete the form.");
      return;
    }

    try {
      const created = await onRegister({
        studentName: formData.studentName.trim(),
        rollNumber: formData.rollNumber.trim().toUpperCase(),
        email: formData.email.trim().toLowerCase(),
        department: formData.department.trim(),
        eventId: formData.eventId,
      });
      setFormData(INITIAL_FORM);
      setSuccess(
        `Registered ${created.studentName} (${created.rollNumber}) for "${
          created.eventId?.title || "selected event"
        }".`
      );
    } catch (err) {
      setError(err.message || "Failed to register student.");
    }
  };

  const selectedEvent = events.find((ev) => ev._id === formData.eventId);

  return (
    <section className="card">
      <div className="card-header">
        <h2>Student Event Registration</h2>
        <p>
          Fill in your details and choose an available event. Duplicate
          registrations for the same event are not permitted.
        </p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {events.length === 0 ? (
        <div className="state-box">
          No events are currently available for registration. Please add an
          event in Manage Events first.
        </div>
      ) : (
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="student-name">Student Name *</label>
            <input
              id="student-name"
              name="studentName"
              type="text"
              placeholder="e.g. Aarav Sharma"
              value={formData.studentName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="roll-number">Roll Number *</label>
            <input
              id="roll-number"
              name="rollNumber"
              type="text"
              placeholder="e.g. CS2024001"
              value={formData.rollNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="student-email">Email Address *</label>
            <input
              id="student-email"
              name="email"
              type="email"
              placeholder="e.g. aarav@college.edu"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="student-department">Department *</label>
            <input
              id="student-department"
              name="department"
              type="text"
              placeholder="e.g. Computer Science"
              value={formData.department}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group form-group-full">
            <label htmlFor="event-select">Select Event *</label>
            <select
              id="event-select"
              name="eventId"
              value={formData.eventId}
              onChange={handleChange}
              required
            >
              <option value="">-- Choose an event --</option>
              {events.map((event) => {
                const registered = event.registeredCount ?? 0;
                const isFull = registered >= event.maxParticipants;
                return (
                  <option key={event._id} value={event._id} disabled={isFull}>
                    {event.title} — {event.category} ({formatDate(event.eventDate)})
                    {isFull
                      ? " [Full]"
                      : ` [${event.maxParticipants - registered} seats left]`}
                  </option>
                );
              })}
            </select>
          </div>

          {selectedEvent && (
            <div className="selected-event-preview form-group-full">
              <strong>{selectedEvent.title}</strong>
              <span>
                {selectedEvent.category} &bull; {selectedEvent.venue} &bull;{" "}
                {formatDate(selectedEvent.eventDate)} &bull;{" "}
                {selectedEvent.registeredCount ?? 0} /{" "}
                {selectedEvent.maxParticipants} registered
              </span>
            </div>
          )}

          <div className="form-actions form-group-full">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? "Registering..." : "Register Student"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setFormData(INITIAL_FORM);
                setError("");
                setSuccess("");
              }}
              disabled={submitting}
            >
              Clear
            </button>
          </div>
        </form>
      )}
    </section>
  );
};

export default RegistrationForm;
