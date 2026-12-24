const CATEGORIES = ["Workshop", "Seminar", "Hackathon", "Competition"];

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

const Dashboard = ({ events, registrations, loading, onNavigate }) => {
  const totalSeats = events.reduce(
    (sum, event) => sum + (Number(event.maxParticipants) || 0),
    0
  );

  const categoryCounts = CATEGORIES.map((category) => ({
    category,
    count: events.filter((event) => event.category === category).length,
  }));

  const upcomingEvents = events.slice(0, 4);
  const recentRegistrations = registrations.slice(0, 5);

  return (
    <div className="page-stack">
      <section className="hero-card">
        <div className="hero-copy">
          <span className="eyebrow">Campus operations / 2026</span>
          <h1>Campus Event Registration Dashboard</h1>
          <p>
            Manage institute events, track student registrations, and monitor
            participation in real time.
          </p>
        </div>
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onNavigate("events")}
          >
            <Plus size={17} /> Manage Events
          </button>
          <button
            type="button"
            className="btn btn-outline-light"
            onClick={() => onNavigate("register")}
          >
            <Users size={17} /> Register Student
          </button>
        </div>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <span className="stat-label">Total Events</span>
          <strong className="stat-value">{loading ? "..." : events.length}</strong>
          <span className="stat-hint">Active campus events</span>
        </article>

        <article className="stat-card">
          <span className="stat-label">Total Registrations</span>
          <strong className="stat-value">
            {loading ? "..." : registrations.length}
          </strong>
          <span className="stat-hint">Students enrolled</span>
        </article>

        <article className="stat-card">
          <span className="stat-label">Total Capacity</span>
          <strong className="stat-value">{loading ? "..." : totalSeats}</strong>
          <span className="stat-hint">Combined seat limit</span>
        </article>

        <article className="stat-card">
          <span className="stat-label">Categories</span>
          <strong className="stat-value">
            {loading
              ? "..."
              : categoryCounts.filter((c) => c.count > 0).length}
          </strong>
          <span className="stat-hint">Out of 4 categories</span>
        </article>
      </section>

      <section className="card">
        <div className="card-header">
          <h2>Events by Category</h2>
        </div>
        <div className="category-grid">
          {categoryCounts.map(({ category, count }) => (
            <div
              key={category}
              className={`category-tile badge-${category.toLowerCase()}`}
            >
              <span>{category}</span>
              <strong>{count}</strong>
            </div>
          ))}
        </div>
      </section>

      <div className="two-col-grid">
        <section className="card">
          <div className="card-header card-header-row">
            <h2>Upcoming Events</h2>
            <button
              type="button"
              className="btn-link"
              onClick={() => onNavigate("events")}
            >
              View all &rarr;
            </button>
          </div>

          {loading ? (
            <div className="state-box">Loading events...</div>
          ) : upcomingEvents.length === 0 ? (
            <div className="state-box">No events created yet.</div>
          ) : (
            <ul className="compact-list">
              {upcomingEvents.map((event) => (
                <li key={event._id} className="compact-item">
                  <div>
                    <strong>{event.title}</strong>
                    <small>
                      {event.venue} &bull; {formatDate(event.eventDate)}
                    </small>
                  </div>
                  <span
                    className={`badge badge-${(event.category || "").toLowerCase()}`}
                  >
                    {event.category}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <div className="card-header card-header-row">
            <h2>Recent Registrations</h2>
            <button
              type="button"
              className="btn-link"
              onClick={() => onNavigate("registrations")}
            >
              View all &rarr;
            </button>
          </div>

          {loading ? (
            <div className="state-box">Loading registrations...</div>
          ) : recentRegistrations.length === 0 ? (
            <div className="state-box">No students registered yet.</div>
          ) : (
            <ul className="compact-list">
              {recentRegistrations.map((reg) => (
                <li key={reg._id} className="compact-item">
                  <div>
                    <strong>
                      {reg.studentName} ({reg.rollNumber})
                    </strong>
                    <small>
                      {reg.department} &bull; {reg.eventId?.title || "Event removed"}
                    </small>
                  </div>
                  <span className="seat-pill">
                    {reg.eventId?.category || "N/A"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
import { ArrowRight, CalendarDays, TicketCheck, Users, Layers3, Plus } from "lucide-react";

