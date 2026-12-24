import { useState, useEffect, useCallback } from "react";
import EventForm from "../components/EventForm.jsx";
import EventList from "../components/EventList.jsx";
import {
  getEvents,
  createEvent,
  deleteEvent,
} from "../services/event.service.js";

const Events = ({ onDataChange }) => {
  const [events, setEvents] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const fetchEvents = useCallback(async (query = "") => {
    setLoading(true);
    setError("");
    try {
      const data = await getEvents(query);
      setEvents(data);
    } catch (err) {
      setError(err.message || "Failed to load events.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchEvents(searchQuery);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery, fetchEvents]);

  const handleAddEvent = async (eventData) => {
    setSubmitting(true);
    try {
      await createEvent(eventData);
      await fetchEvents(searchQuery);
      if (onDataChange) onDataChange();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteEvent = async (event) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${event.title}"? Associated registrations will also be removed.`
    );
    if (!confirmed) return;

    setDeletingId(event._id);
    setError("");
    try {
      await deleteEvent(event._id);
      await fetchEvents(searchQuery);
      if (onDataChange) onDataChange();
    } catch (err) {
      setError(err.message || "Failed to delete event.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="page-stack">
      <div className="page-heading">
        <h1>Manage Events</h1>
        <p>Add new campus events, search existing ones, or remove outdated events.</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <EventForm onAddEvent={handleAddEvent} submitting={submitting} />

      <EventList
        events={events}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onDeleteEvent={handleDeleteEvent}
        deletingId={deletingId}
        loading={loading}
      />
    </div>
  );
};

export default Events;
