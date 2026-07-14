import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiCalendar,
  FiXCircle,
  FiCheckSquare,
  FiClock,
  FiLogIn,
  FiLogOut,
  FiPlusCircle,
  FiBell,
} from "react-icons/fi";
import useFetch from "../hooks/useFetch";
import useGeolocation from "../hooks/useGeolocation";
import dashboardService from "../services/dashboardService";
import attendanceService from "../services/attendanceService";
import { useAuth } from "../context/AuthContext";
import StatCard from "../components/dashboard/StatCard";
import Loader from "../components/ui/Loader";
import ErrorState from "../components/ui/ErrorState";
import EmptyState from "../components/ui/EmptyState";
import StatusBadge from "../components/ui/StatusBadge";
import { formatTime, timeAgo } from "../utils/formatters";

const DashboardPage = () => {
  const { employee } = useAuth();
  const { getPosition, loading: locLoading } = useGeolocation();
  const { data, loading, error, refetch } = useFetch(dashboardService.getDashboard, []);

  const handleCheckIn = async () => {
    try {
      const { lat, lng } = await getPosition();
      const res = await attendanceService.checkIn(lat, lng);
      toast.success(res.message);
      refetch();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleCheckOut = async () => {
    try {
      const { lat, lng } = await getPosition();
      const res = await attendanceService.checkOut(lat, lng);
      toast.success(res.message);
      refetch();
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader label="Loading your dashboard..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  const { stats, todayAttendance, upcomingTasks, recentNotifications, recentActivities } = data;
  const hasCheckedIn = !!todayAttendance?.checkIn?.time;
  const hasCheckedOut = !!todayAttendance?.checkOut?.time;

  return (
    <div className="space-y-6">
      <div className="card flex flex-col justify-between gap-4 bg-gradient-to-r from-primary-600 to-primary-700 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-primary-100">Welcome back,</p>
          <h1 className="text-2xl font-bold text-white">{employee?.fullName}</h1>
          <p className="mt-1 text-sm text-primary-100">
            {employee?.position} · {employee?.department}
          </p>
        </div>
        <div className="flex gap-2">
          {!hasCheckedIn ? (
            <button onClick={handleCheckIn} disabled={locLoading} className="btn bg-white text-primary-700 hover:bg-primary-50">
              <FiLogIn size={16} /> Check In
            </button>
          ) : !hasCheckedOut ? (
            <button onClick={handleCheckOut} disabled={locLoading} className="btn bg-white text-primary-700 hover:bg-primary-50">
              <FiLogOut size={16} /> Check Out
            </button>
          ) : (
            <span className="btn bg-white/20 text-white">Day complete ✓</span>
          )}
          <Link to="/leaves" className="btn bg-primary-800 text-white hover:bg-primary-900">
            <FiPlusCircle size={16} /> Request Leave
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={FiCalendar} label="Present Days" value={stats.presentDays} color="green" />
        <StatCard icon={FiXCircle} label="Absent Days" value={stats.absentDays} color="red" />
        <StatCard icon={FiCheckSquare} label="Pending Tasks" value={stats.pendingTasks} color="orange" />
        <StatCard
          icon={FiClock}
          label="Remaining Leave"
          value={stats.remainingLeaveBalance}
          suffix="days"
          color="blue"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <h2 className="mb-4 font-semibold text-ink-900">Today's Attendance</h2>
          {todayAttendance ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <p className="text-xs text-ink-500">Check In</p>
                <p className="font-semibold text-ink-900">{formatTime(todayAttendance.checkIn?.time)}</p>
              </div>
              <div>
                <p className="text-xs text-ink-500">Check Out</p>
                <p className="font-semibold text-ink-900">{formatTime(todayAttendance.checkOut?.time)}</p>
              </div>
              <div>
                <p className="text-xs text-ink-500">Working Hours</p>
                <p className="font-semibold text-ink-900">{todayAttendance.workingHours || 0}h</p>
              </div>
              <div>
                <p className="text-xs text-ink-500">Status</p>
                <StatusBadge status={todayAttendance.status} />
              </div>
            </div>
          ) : (
            <EmptyState
              icon={FiClock}
              title="You haven't checked in yet"
              description="Use the Check In button above once you're at the office."
            />
          )}
        </div>

        <div className="card">
          <h2 className="mb-4 font-semibold text-ink-900">Notifications</h2>
          {recentNotifications?.length ? (
            <ul className="space-y-3">
              {recentNotifications.map((n) => (
                <li key={n._id} className="flex gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                    <FiBell size={14} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink-900">{n.title}</p>
                    <p className="truncate text-xs text-ink-500">{timeAgo(n.createdAt)}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={FiBell} title="No notifications yet" />
          )}
          <Link to="/notifications" className="mt-4 block text-center text-sm font-semibold text-primary-600 hover:underline">
            View all
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card">
          <h2 className="mb-4 font-semibold text-ink-900">Upcoming Tasks</h2>
          {upcomingTasks?.length ? (
            <ul className="divide-y divide-ink-200">
              {upcomingTasks.map((t) => (
                <li key={t._id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-ink-900">{t.title}</p>
                    <p className="text-xs text-ink-500">Priority: {t.priority}</p>
                  </div>
                  <StatusBadge status={t.status} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={FiCheckSquare} title="No upcoming tasks" description="You're all caught up." />
          )}
          <Link to="/tasks" className="mt-4 block text-center text-sm font-semibold text-primary-600 hover:underline">
            View all tasks
          </Link>
        </div>

        <div className="card">
          <h2 className="mb-4 font-semibold text-ink-900">Recent Activity</h2>
          {recentActivities?.length ? (
            <ul className="space-y-3">
              {recentActivities.map((a, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" />
                  <div>
                    <p className="text-ink-900">{a.description}</p>
                    <p className="text-xs text-ink-500">{timeAgo(a.time)}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={FiClock} title="No recent activity" />
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
