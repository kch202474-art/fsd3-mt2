import { useState } from "react";

const CATEGORIES = ["Workshop", "Seminar", "Hackathon", "Competition"];

const INITIAL_FORM = {
  title: "",
  description: "",
  category: "Workshop",
  venue: "",
  eventDate: "",
  maxParticipants: "",
};

const EventForm = ({ onAddEvent, submitting }) => {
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
      !formData.title.trim() ||
      !formData.description.trim() ||
      !formData.category ||
      !formData.venue.trim() ||
      !formData.eventDate ||
      !formData.maxParticipants
    ) {
      setError("Please fill in all required event fields.");
      return;
    }

    const parsedMax = Number(formData.maxParticipants);
    if (!Number.isInteger(parsedMax) || parsedMax < 1) {
      setError("Maximum participants must be a positive whole number.");
      return;
    }

    try {
      await onAddEvent({
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category,
        venue: formData.venue.trim(),
        eventDate: formData.eventDate,
        maxParticipants: parsedMax,
      });
      setFormData(INITIAL_FORM);
      setSuccess("Event added successfully.");
    } catch (err) {
      setError(err.message || "Failed to add event.");
    }
  };

  return (
    <section className="card">
      <div className="card-header">
        <h2>Add New Event</h2>
        <p>Create a campus event for students to discover and register.</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="event-title">Event Title *</label>
          <input
            id="event-title"
            name="title"
            type="text"
            placeholder="e.g. React & Node.js Bootcamp"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="event-category">Category *</label>
          <select
            id="event-category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="event-description">Description *</label>
          <textarea
            id="event-description"
            name="description"
            rows="3"
            placeholder="Describe the agenda, prerequisites, and highlights..."
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="event-venue">Venue *</label>
          <input
            id="event-venue"
            name="venue"
            type="text"
            placeholder="e.g. Main Auditorium"
            value={formData.venue}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="event-date">Event Date *</label>
          <input
            id="event-date"
            name="eventDate"
            type="date"
            value={formData.eventDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="event-max">Max Participants *</label>
          <input
            id="event-max"
            name="maxParticipants"
            type="number"
            min="1"
            step="1"
            placeholder="e.g. 100"
            value={formData.maxParticipants}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-actions form-group-full">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? "Adding Event..." : "Add Event"}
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
    </section>
  );
};

export default EventForm;
