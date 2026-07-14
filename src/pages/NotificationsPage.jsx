import toast from "react-hot-toast";
import {
  FiBell,
  FiCheckSquare,
  FiCalendar,
  FiClock,
  FiUsers,
  FiTrash2,
} from "react-icons/fi";
import useFetch from "../hooks/useFetch";
import notificationService from "../services/notificationService";
import PageHeader from "../components/ui/PageHeader";
import Loader from "../components/ui/Loader";
import ErrorState from "../components/ui/ErrorState";
import EmptyState from "../components/ui/EmptyState";
import { timeAgo } from "../utils/formatters";

const ICON_MAP = {
  "New Task": FiCheckSquare,
  "Leave Approved": FiCalendar,
  "Leave Rejected": FiCalendar,
  "Attendance Reminder": FiClock,
  "Meeting Reminder": FiUsers,
  General: FiBell,
};

const NotificationsPage = () => {
  const { data, loading, error, refetch, setData } = useFetch(
    notificationService.getMyNotifications,
    []
  );

  const handleMarkRead = async (id) => {
    try {
      await notificationService.markAsRead(id);
      setData((prev) => ({
        ...prev,
        data: prev.data.map((n) => (n._id === id ? { ...n, isRead: true } : n)),
      }));
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await notificationService.markAllAsRead();
      setData((prev) => ({ ...prev, data: prev.data.map((n) => ({ ...n, isRead: true })) }));
      toast.success("All notifications marked as read");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await notificationService.remove(id);
      setData((prev) => ({ ...prev, data: prev.data.filter((n) => n._id !== id) }));
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        actions={
          data?.data?.some((n) => !n.isRead) && (
            <button className="btn-secondary" onClick={handleMarkAllRead}>
              Mark all as read
            </button>
          )
        }
      />

      <div className="card">
        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : data?.data?.length ? (
          <ul className="divide-y divide-ink-200">
            {data.data.map((n) => {
              const Icon = ICON_MAP[n.type] || FiBell;
              return (
                <li
                  key={n._id}
                  className={`flex items-start gap-3 py-4 first:pt-0 last:pb-0 ${
                    !n.isRead ? "bg-primary-50/40 -mx-5 px-5 rounded-xl" : ""
                  }`}
                  onClick={() => !n.isRead && handleMarkRead(n._id)}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-ink-900">{n.title}</p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(n._id);
                        }}
                        className="text-ink-500 hover:text-danger"
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </div>
                    <p className="text-sm text-ink-500">{n.description}</p>
                    <p className="mt-1 text-xs text-ink-500">{timeAgo(n.createdAt)}</p>
                  </div>
                  {!n.isRead && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary-600" />}
                </li>
              );
            })}
          </ul>
        ) : (
           <EmptyState  icon={FiClock} title="Coming Soon" description="This feature will be available in a future release." />
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
