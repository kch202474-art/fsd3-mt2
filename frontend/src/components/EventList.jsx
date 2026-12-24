const formatDate = (dateString) => {
  if (!dateString) return "TBA";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "TBA";
  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const EventList = ({
  events,
  searchQuery,
  onSearchChange,
  onDeleteEvent,
  deletingId,
  loading,
}) => {
  return (
    <section className="card">
      <div className="card-header card-header-row">
        <div>
          <h2>Available Events ({events.length})</h2>
          <p>Browse, search by title, or remove campus events.</p>
        </div>

        <div className="search-box">
          <input
            type="search"
            placeholder="Search events by title..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search events by title"
          />
        </div>
      </div>

      {loading ? (
        <div className="state-box">Loading events...</div>
      ) : events.length === 0 ? (
        <div className="state-box">
          {searchQuery.trim()
            ? `No events found matching "${searchQuery.trim()}".`
            : "No events available yet. Add a new event above to get started."}
        </div>
      ) : (
        <div className="events-grid">
          {events.map((event) => {
            const registered = event.registeredCount ?? 0;
            const isFull = registered >= event.maxParticipants;
            const badgeClass = `badge badge-${(event.category || "").toLowerCase()}`;

            return (
              <article key={event._id} className="event-card">
                <div className="event-card-top">
                  <span className={badgeClass}>{event.category}</span>
                  <span className={`seat-pill ${isFull ? "full" : ""}`}>
                    {registered} / {event.maxParticipants} seats
                  </span>
                </div>

                <h3>{event.title}</h3>
                <p className="event-description">{event.description}</p>

                <dl className="event-meta">
                  <div>
                    <dt>Venue</dt>
                    <dd>{event.venue}</dd>
                  </div>
                  <div>
                    <dt>Date</dt>
                    <dd>{formatDate(event.eventDate)}</dd>
                  </div>
                </dl>

                <div className="event-card-footer">
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => onDeleteEvent(event)}
                    disabled={deletingId === event._id}
                  >
                    {deletingId === event._id ? "Deleting..." : "Delete Event"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default EventList;
