import { useState } from "react";
import toast from "react-hot-toast";
import { FiCheckSquare, FiCalendar, FiClock } from "react-icons/fi";
import useFetch from "../hooks/useFetch";
import taskService from "../services/taskService";
import PageHeader from "../components/ui/PageHeader";
import Loader from "../components/ui/Loader";
import ErrorState from "../components/ui/ErrorState";
import EmptyState from "../components/ui/EmptyState";
import StatusBadge from "../components/ui/StatusBadge";
import { formatDate } from "../utils/formatters";

const STATUS_TABS = ["All", "Pending", "In Progress", "Completed"];
const NEXT_STATUS = ["Pending", "In Progress", "Completed"];

const PRIORITY_DOT = {
  Low: "bg-ink-300",
  Medium: "bg-primary-500",
  High: "bg-warning",
  Urgent: "bg-danger",
};

const TasksPage = () => {
  const [tab, setTab] = useState("All");
  const { data: tasks, loading, error, refetch, setData } = useFetch(
    () => taskService.getMyTasks(tab === "All" ? undefined : tab),
    [tab]
  );

  const handleStatusChange = async (task, status) => {
    try {
      const updated = await taskService.updateStatus(task._id, status);
      setData((prev) => prev.map((t) => (t._id === task._id ? updated : t)));
      toast.success(`Task marked as ${status}`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Tasks" />

      <div className="flex gap-2 overflow-x-auto pb-1">
        {STATUS_TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
              tab === t ? "bg-primary-600 text-white" : "bg-white text-ink-700 border border-ink-200 hover:bg-ink-100"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : tasks?.length ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tasks.map((task) => (
            <div key={task._id} className="card flex flex-col gap-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${PRIORITY_DOT[task.priority]}`} />
                  <h3 className="font-semibold text-ink-900">{task.title}</h3>
                </div>
                <StatusBadge status={task.status} />
              </div>
              {task.description && <p className="text-sm text-ink-500">{task.description}</p>}
              <div className="flex items-center justify-between text-xs text-ink-500">
                <span className="flex items-center gap-1">
                  <FiCalendar size={12} /> Due {formatDate(task.deadline)}
                </span>
                <span>By {task.assignedBy}</span>
              </div>
              <select
                className="input mt-1"
                value={task.status}
                onChange={(e) => handleStatusChange(task, e.target.value)}
              >
                {NEXT_STATUS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState  icon={FiClock} title="Coming Soon" description="This feature will be available in a future release." />
      )}
    </div>
  );

};

export default TasksPage;
