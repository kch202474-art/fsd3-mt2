import { useState, useMemo } from "react";
import RegistrationForm from "../components/RegistrationForm.jsx";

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

const Registrations = ({
  mode = "register",
  events,
  registrations,
  loading,
  onRegister,
  submitting,
}) => {
  const [filterEventId, setFilterEventId] = useState("all");
  const [studentSearch, setStudentSearch] = useState("");

  const filteredRegistrations = useMemo(() => {
    return registrations.filter((reg) => {
      const matchesEvent =
        filterEventId === "all" || reg.eventId?._id === filterEventId;

      const query = studentSearch.trim().toLowerCase();
      const matchesSearch =
        !query ||
        reg.studentName?.toLowerCase().includes(query) ||
        reg.rollNumber?.toLowerCase().includes(query) ||
        reg.email?.toLowerCase().includes(query) ||
        reg.department?.toLowerCase().includes(query) ||
        reg.eventId?.title?.toLowerCase().includes(query);

      return matchesEvent && matchesSearch;
    });
  }, [registrations, filterEventId, studentSearch]);

  return (
    <div className="page-stack">
      <div className="page-heading">
        <h1>
          {mode === "register" ? "Student Registration" : "View Registrations"}
        </h1>
        <p>
          {mode === "register"
            ? "Register students for available campus events."
            : "Browse all registered students along with their selected event details."}
        </p>
      </div>

      {mode === "register" && (
        <RegistrationForm
          events={events}
          onRegister={onRegister}
          submitting={submitting}
        />
      )}

      <section className="card">
        <div className="card-header card-header-row">
          <div>
            <h2>Registered Students ({filteredRegistrations.length})</h2>
            <p>All confirmed registrations stored in MongoDB.</p>
          </div>

          <div className="filters-row">
            <select
              value={filterEventId}
              onChange={(e) => setFilterEventId(e.target.value)}
              aria-label="Filter registrations by event"
            >
              <option value="all">All Events</option>
              {events.map((event) => (
                <option key={event._id} value={event._id}>
                  {event.title}
                </option>
              ))}
            </select>

            <input
              type="search"
              placeholder="Search student, roll no, or event..."
              value={studentSearch}
              onChange={(e) => setStudentSearch(e.target.value)}
              aria-label="Search registered students"
            />
          </div>
        </div>

        {loading ? (
          <div className="state-box">Loading registrations...</div>
        ) : filteredRegistrations.length === 0 ? (
          <div className="state-box">
            {registrations.length === 0
              ? "No student registrations recorded yet."
              : "No registrations match your current filter."}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student Name</th>
                  <th>Roll Number</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Selected Event</th>
                  <th>Category</th>
                  <th>Venue &amp; Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredRegistrations.map((reg) => (
                  <tr key={reg._id}>
                    <td className="cell-strong">{reg.studentName}</td>
                    <td>
                      <span className="roll-chip">{reg.rollNumber}</span>
                    </td>
                    <td>{reg.email}</td>
                    <td>{reg.department}</td>
                    <td className="cell-strong">
                      {reg.eventId?.title || "Event removed"}
                    </td>
                    <td>
                      {reg.eventId?.category ? (
                        <span
                          className={`badge badge-${reg.eventId.category.toLowerCase()}`}
                        >
                          {reg.eventId.category}
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>
                      {reg.eventId ? (
                        <span>
                          {reg.eventId.venue}
                          <br />
                          <small>{formatDate(reg.eventId.eventDate)}</small>
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default Registrations;
