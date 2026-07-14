import {
  FiUsers,
  FiUserCheck,
  FiUserX,
  FiCalendar,
  FiClock,
  FiAlertCircle,
  FiFileText,
  FiTrendingUp,
  FiPieChart,
  FiUserPlus,
} from "react-icons/fi";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";
import useFetch from "../../hooks/useFetch";
import adminService from "../../services/adminService";
import PageHeader from "../../components/ui/PageHeader";
import Loader from "../../components/ui/Loader";
import ErrorState from "../../components/ui/ErrorState";
import EmptyState from "../../components/ui/EmptyState";
import StatCard from "../../components/dashboard/StatCard";
import { timeAgo } from "../../utils/formatters";

const CHART_COLORS = {
  Present: "#16A34A",
  Late: "#EA580C",
  Absent: "#DC2626",
  "On Leave": "#2563EB",
};

const AdminDashboardPage = () => {
  const { data, loading, error, refetch } = useFetch(adminService.getDashboard, []);

  if (loading) return <Loader label="Loading admin dashboard..." />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  const { stats, recentActivities } = data;

  const attendanceBreakdown = [
    { name: "Present", value: stats.presentToday },
    { name: "Late", value: stats.lateToday },
    { name: "Absent", value: stats.absentToday },
    { name: "On Leave", value: stats.onLeaveToday },
  ].filter((d) => d.value > 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Dashboard"
        subtitle="Company-wide overview across employees, attendance, and leave"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={FiUsers} label="Total Employees" value={stats.totalEmployees} color="blue" />
        <StatCard icon={FiUserCheck} label="Active Employees" value={stats.activeEmployees} color="green" />
        <StatCard icon={FiUserX} label="Inactive Employees" value={stats.inactiveEmployees} color="red" />
        <StatCard
          icon={FiPieChart}
          label="Attendance Rate Today"
          value={stats.attendancePercentage}
          suffix="%"
          color="blue"
        />

        <StatCard icon={FiUserCheck} label="Present Today" value={stats.presentToday} color="green" />
        <StatCard icon={FiClock} label="Late Today" value={stats.lateToday} color="orange" />
        <StatCard icon={FiUserX} label="Absent Today" value={stats.absentToday} color="red" />
        <StatCard icon={FiCalendar} label="On Leave Today" value={stats.onLeaveToday} color="blue" />

        <StatCard
          icon={FiAlertCircle}
          label="Pending Leave Requests"
          value={stats.pendingLeaveRequests}
          color="orange"
        />
        <StatCard
          icon={FiTrendingUp}
          label="Overtime This Month"
          value={stats.totalOvertimeHoursMonth}
          suffix="hrs"
          color="blue"
        />
      </div>

      {!stats.payrollModuleReady && (
        <div className="card bg-primary-50 text-sm text-primary-800">
          <p>
            <span className="font-semibold">Payroll figures coming soon —</span> Total Monthly
            Payroll and Total Deductions will appear here once the Payroll module is built (next
            up after Employee, Attendance, Leave and Task management).
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="card lg:col-span-1">
          <h2 className="mb-4 font-semibold text-ink-900">Today's Attendance Breakdown</h2>
          {attendanceBreakdown.length ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={attendanceBreakdown}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                >
                  {attendanceBreakdown.map((entry) => (
                    <Cell key={entry.name} fill={CHART_COLORS[entry.name]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState icon={FiPieChart} title="No attendance recorded yet today" />
          )}
        </div>

        <div className="card lg:col-span-2">
          <h2 className="mb-4 font-semibold text-ink-900">Recent Activity</h2>
          {recentActivities?.length ? (
            <ul className="space-y-4">
              {recentActivities.map((a, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                    {a.type === "employee_created" ? (
                      <FiUserPlus size={14} />
                    ) : (
                      <FiFileText size={14} />
                    )}
                  </div>
                  <div>
                    <p className="text-ink-900">{a.description}</p>
                    <p className="text-xs text-ink-500">{timeAgo(a.time)}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon={FiFileText} title="No recent activity" />
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
