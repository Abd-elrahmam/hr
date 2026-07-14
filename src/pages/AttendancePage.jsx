import { useState } from "react";
import toast from "react-hot-toast";
import { FiLogIn, FiLogOut, FiMapPin, FiClock } from "react-icons/fi";
import useFetch from "../hooks/useFetch";
import useGeolocation from "../hooks/useGeolocation";
import attendanceService from "../services/attendanceService";
import PageHeader from "../components/ui/PageHeader";
import Loader from "../components/ui/Loader";
import ErrorState from "../components/ui/ErrorState";
import EmptyState from "../components/ui/EmptyState";
import StatusBadge from "../components/ui/StatusBadge";
import StatCard from "../components/dashboard/StatCard";
import { formatDate, formatTime, minutesToHrsMins } from "../utils/formatters";
import { FiCalendar, FiXCircle, FiTrendingUp } from "react-icons/fi";

const AttendancePage = () => {
  const { getPosition, loading: locLoading } = useGeolocation();
  const [page, setPage] = useState(1);

  const today = useFetch(attendanceService.getToday, []);
  const summary = useFetch(attendanceService.getSummary, []);
  const history = useFetch(() => attendanceService.getHistory({ page, limit: 8 }), [page]);

  const refreshAll = () => {
    today.refetch();
    summary.refetch();
    history.refetch();
  };

  const handleCheckIn = async () => {
    try {
      const { lat, lng } = await getPosition();
      const res = await attendanceService.checkIn(lat, lng);
      toast.success(res.message);
      refreshAll();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleCheckOut = async () => {
    try {
      const { lat, lng } = await getPosition();
      const res = await attendanceService.checkOut(lat, lng);
      toast.success(res.message);
      refreshAll();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const hasCheckedIn = !!today.data?.checkIn?.time;
  const hasCheckedOut = !!today.data?.checkOut?.time;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Attendance"
       
        actions={
          <>
            {!hasCheckedIn ? (
              <button onClick={handleCheckIn} disabled={locLoading} className="btn-primary">
                <FiLogIn size={16} /> Check In
              </button>
            ) : !hasCheckedOut ? (
              <button onClick={handleCheckOut} disabled={locLoading} className="btn-primary">
                <FiLogOut size={16} /> Check Out
              </button>
            ) : (
              <span className="badge-success">Day complete</span>
            )}
          </>
        }
      />

      <div className="card flex items-start gap-3 bg-primary-50 text-sm text-primary-800">
        <FiMapPin className="mt-0.5 shrink-0" size={18} />
        <p>
          Check-in uses your browser's location to confirm you're on-site. Make sure location
          access is enabled for this site, and that you're within the company's allowed radius.
        </p>
      </div>

      {summary.data && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={FiCalendar} label="Present Days (Month)" value={summary.data.presentDays} color="green" />
          <StatCard icon={FiXCircle} label="Absent Days (Month)" value={summary.data.absentDays} color="red" />
          <StatCard icon={FiClock} label="Late Days (Month)" value={summary.data.lateDays} color="orange" />
          <StatCard
            icon={FiTrendingUp}
            label="Overtime (Month)"
            value={minutesToHrsMins(summary.data.totalOvertimeMinutes)}
            color="blue"
          />
        </div>
      )}

      <div className="card">
        <h2 className="mb-4 font-semibold text-ink-900">Today</h2>
        {today.loading ? (
          <Loader />
        ) : today.data ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            <div>
              <p className="text-xs text-ink-500">Check In</p>
              <p className="font-semibold text-ink-900">{formatTime(today.data.checkIn?.time)}</p>
            </div>
            <div>
              <p className="text-xs text-ink-500">Check Out</p>
              <p className="font-semibold text-ink-900">{formatTime(today.data.checkOut?.time)}</p>
            </div>
            <div>
              <p className="text-xs text-ink-500">Working Hours</p>
              <p className="font-semibold text-ink-900">{today.data.workingHours || 0}h</p>
            </div>
            <div>
              <p className="text-xs text-ink-500">Late</p>
              <p className="font-semibold text-ink-900">{minutesToHrsMins(today.data.lateMinutes)}</p>
            </div>
            <div>
              <p className="text-xs text-ink-500">Status</p>
              <StatusBadge status={today.data.status} />
            </div>
          </div>
        ) : (
          <EmptyState icon={FiClock} title="You haven't checked in today" />
        )}
      </div>
       {/* History  */}
      <div className="card">
        <h2 className="mb-4 font-semibold text-ink-900">Attendance History</h2>
        {history.loading ? (
          <Loader />
        ) : history.error ? (
          <ErrorState message={history.error} onRetry={history.refetch} />
        ) : history.data?.data?.length ? (
          <>
            <div className="overflow-x-auto">
              {/* table attendence */}
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-ink-200 text-left text-xs text-ink-500">
                    <th className="pb-2 pr-4 font-medium">Date</th>
                    <th className="pb-2 pr-4 font-medium">Check In</th>
                    <th className="pb-2 pr-4 font-medium">Check Out</th>
                    <th className="pb-2 pr-4 font-medium">Working Hours</th>
                    <th className="pb-2 pr-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-200">
                  {history.data.data.map((r) => (
                    <tr key={r._id}>
                      <td className="py-3 pr-4 text-ink-900">{formatDate(r.date)}</td>
                      <td className="py-3 pr-4 text-ink-700">{formatTime(r.checkIn?.time)}</td>
                      <td className="py-3 pr-4 text-ink-700">{formatTime(r.checkOut?.time)}</td>
                      <td className="py-3 pr-4 text-ink-700">{r.workingHours || 0}h</td>
                      <td className="py-3 pr-4">
                        <StatusBadge status={r.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {history.data.pagination?.totalPages > 1 && (
              <div className="mt-4 flex items-center justify-between text-sm">
                <button
                  className="btn-secondary"
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </button>
                <span className="text-ink-500">
                  Page {history.data.pagination.page} of {history.data.pagination.totalPages}
                </span>
                <button
                  className="btn-secondary"
                  disabled={page === history.data.pagination.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <EmptyState icon={FiClock} title="No attendance records yet" />
        )}
      </div>
    </div>
  );
};

export default AttendancePage;
