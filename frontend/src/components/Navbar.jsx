import { CalendarDays, LayoutDashboard, Settings, UserPlus, Users } from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "events", label: "Events", icon: Settings },
  { id: "register", label: "Registration", icon: UserPlus },
  { id: "registrations", label: "Students", icon: Users },
];

const Navbar = ({ activePage, onNavigate }) => {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="brand"
          onClick={() => onNavigate("dashboard")}
        >
          <span className="brand-badge"><CalendarDays size={20} strokeWidth={2.4} /></span>
          <span className="brand-text">
            <strong>Campus Events</strong>
            <small>Registration System</small>
          </span>
        </button>

        <nav className="nav-links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-link ${activePage === item.id ? "active" : ""}`}
                onClick={() => onNavigate(item.id)}
              >
                <Icon size={15} strokeWidth={2} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
