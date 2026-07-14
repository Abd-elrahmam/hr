import { NavLink } from "react-router-dom";
import {
  FiGrid,
  FiUser,
  FiClock,
  FiCalendar,
  FiCheckSquare,
  FiBell,
  FiFolder,
  FiSettings,
  FiX,
} from "react-icons/fi";
import logo from "../../assets/image.png";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: FiGrid, end: true },
  { to: "/profile", label: "My Profile", icon: FiUser },
  { to: "/attendance", label: "Attendance", icon: FiClock },
  { to: "/leaves", label: "Leave Requests", icon: FiCalendar },
  { to: "/tasks", label: "Tasks", icon: FiCheckSquare },
  { to: "/notifications", label: "Notifications", icon: FiBell },
  { to: "/documents", label: "Documents", icon: FiFolder },
  { to: "/settings", label: "Settings", icon: FiSettings },
];

const Sidebar = ({ open, onClose, items = NAV_ITEMS }) => {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-ink-900/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-ink-200 bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5">
          <div className="flex items-center gap-2">
  <img
    src={logo}
    alt="HR Flow Logo"
    className="w-10 h-10 object-contain"
  />
            <div>
              <p className="text-sm font-bold leading-tight text-ink-900">
                HR Flow
              </p>
              <p className="text-xs leading-tight text-ink-500">
                Employee Space
              </p>
            </div>
          </div>
          <button
            className="rounded-lg p-1.5 text-ink-500 hover:bg-ink-100 lg:hidden"
            onClick={onClose}
          >
            <FiX size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {items.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary-50 text-primary-700"
                    : "text-ink-700 hover:bg-ink-100"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-ink-200 px-4 py-4">
          <p className="text-xs text-ink-500">
            © {new Date().getFullYear()} HR Flow
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
