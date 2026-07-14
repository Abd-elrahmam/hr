import {
  FiGrid,
  FiUser,
  FiClock,
  FiCalendar,
  FiCheckSquare,
  FiBell,
  FiFolder,
  FiSettings,
  FiUsers,
  FiDollarSign,
  FiBarChart2,
  FiShield,
  FiActivity,
  FiSend,
} from "react-icons/fi";

export const EMPLOYEE_NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: FiGrid, end: true },
  { to: "/profile", label: "My Profile", icon: FiUser },
  { to: "/attendance", label: "Attendance", icon: FiClock },
  { to: "/leaves", label: "Leave Requests", icon: FiCalendar },
  { to: "/tasks", label: "Tasks", icon: FiCheckSquare },
  { to: "/notifications", label: "Notifications", icon: FiBell },
  { to: "/documents", label: "Documents", icon: FiFolder },
  { to: "/settings", label: "Settings", icon: FiSettings },
];

export const ADMIN_NAV_ITEMS = [
  { to: "/admin", label: "Dashboard", icon: FiGrid, end: true },
  { to: "/admin/employees", label: "Employees", icon: FiUsers },
  { to: "/admin/attendance", label: "Attendance", icon: FiClock },
  { to: "/admin/leaves", label: "Leave Requests", icon: FiCalendar },
  { to: "/admin/tasks", label: "Tasks", icon: FiCheckSquare },
  { to: "/admin/payroll", label: "Payroll", icon: FiDollarSign },
  { to: "/admin/reports", label: "Reports", icon: FiBarChart2 },
  { to: "/admin/notifications", label: "Notifications", icon: FiBell },
  { to: "/admin/settings", label: "Settings", icon: FiSettings },
];