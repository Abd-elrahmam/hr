import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiBell,
  FiChevronDown,
  FiLogOut,
  FiUser,
  FiSettings,
} from "react-icons/fi";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import Avatar from "../ui/Avatar";
import notificationService from "../../services/notificationService";

const Navbar = ({ onMenuClick }) => {
  const { employee, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const menuRef = useRef(null);

  useEffect(() => {
    const loadUnread = async () => {
      try {
        const res = await notificationService.getMyNotifications();
        setUnreadCount(res.unreadCount || 0);
      } catch {
        // silent - non-critical widget
      }
    };
    loadUnread();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target))
        setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-ink-200 bg-white/80 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <button
          className="rounded-lg p-2 text-ink-700 hover:bg-ink-100 lg:hidden"
          onClick={onMenuClick}
        >
          <FiMenu size={20} />
        </button>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <Link
          to="/notifications"
          className="relative rounded-lg p-2 text-ink-700 hover:bg-ink-100"
          aria-label="Notifications"
        >
          <FiBell size={19} />
          {unreadCount > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-danger" />
          )}
        </Link>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-ink-100"
          >
            <Avatar
              name={employee?.fullName}
              photo={
                employee?.photo ? `http://localhost:5000${employee.photo}` : ""
              }
            />
            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold leading-tight text-ink-900">
                {employee?.fullName}
              </p>
              <p className="text-xs leading-tight text-ink-500">
                {employee?.position}
              </p>
            </div>
            <FiChevronDown size={16} className="text-ink-500" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-52 rounded-xl border border-ink-200 bg-white py-1.5 shadow-popover">
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-ink-700 hover:bg-ink-100"
              >
                <FiUser size={16} /> My Profile
              </Link>
              <Link
                to="/settings"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-ink-700 hover:bg-ink-100"
              >
                <FiSettings size={16} /> Settings
              </Link>
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 px-4 py-2.5 text-sm text-danger hover:bg-danger-light"
              >
                <FiLogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
