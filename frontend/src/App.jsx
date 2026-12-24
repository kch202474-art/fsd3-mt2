import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Events from "./pages/Events.jsx";
import Registrations from "./pages/Registrations.jsx";
import { getEvents } from "./services/event.service.js";
import {
  getRegistrations,
  createRegistration,
} from "./services/registration.service.js";

const App = () => {
  const [activePage, setActivePage] = useState("dashboard");
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [globalError, setGlobalError] = useState("");
  const [submittingRegistration, setSubmittingRegistration] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    setGlobalError("");
    try {
      const [eventsData, registrationsData] = await Promise.all([
        getEvents(),
        getRegistrations(),
      ]);
      setEvents(eventsData);
      setRegistrations(registrationsData);
    } catch (err) {
      setGlobalError(
        err.message ||
          "Unable to connect to the backend server. Please verify the API is running."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleRegisterStudent = async (registrationData) => {
    setSubmittingRegistration(true);
    try {
      const created = await createRegistration(registrationData);
      await loadData();
      return created;
    } finally {
      setSubmittingRegistration(false);
    }
  };

  return (
    <div className="app-shell min-h-screen">
      <Navbar activePage={activePage} onNavigate={setActivePage} />

      <main className="main-content">
        {globalError && (
          <div className="alert alert-error alert-banner">
            <span>{globalError}</span>
            <button type="button" className="btn btn-sm btn-secondary" onClick={loadData}>
              Retry
            </button>
          </div>
        )}

        {activePage === "dashboard" && (
          <Dashboard
            events={events}
            registrations={registrations}
            loading={loading}
            onNavigate={setActivePage}
          />
        )}

        {activePage === "events" && <Events onDataChange={loadData} />}

        {(activePage === "register" || activePage === "registrations") && (
          <Registrations
            mode={activePage}
            events={events}
            registrations={registrations}
            loading={loading}
            onRegister={handleRegisterStudent}
            submitting={submittingRegistration}
          />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
