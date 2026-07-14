import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import useFetch from "../hooks/useFetch";
import leaveService from "../services/leaveService";
import PageHeader from "../components/ui/PageHeader";
import Loader from "../components/ui/Loader";
import ErrorState from "../components/ui/ErrorState";
import EmptyState from "../components/ui/EmptyState";
import StatusBadge from "../components/ui/StatusBadge";
import Modal from "../components/ui/Modal";
import { formatDate } from "../utils/formatters";
import { FiCalendar } from "react-icons/fi";

const LEAVE_TYPES = ["Annual", "Sick", "Casual", "Unpaid", "Maternity", "Paternity", "Other"];

const LeavesPage = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { data: leaves, loading, error, refetch } = useFetch(leaveService.getMyLeaves, []);
  const balance = useFetch(leaveService.getBalance, []);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      await leaveService.createLeave(values);
      toast.success("Leave request submitted");
      reset();
      setModalOpen(false);
      refetch();
      balance.refetch();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = async (id) => {
    try {
      await leaveService.cancelLeave(id);
      toast.success("Leave request cancelled");
      refetch();
      balance.refetch();
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Leave Requests"
        subtitle={`Remaining balance: ${balance.data ?? "-"} day(s)`}
        actions={
          <button className="btn-primary" onClick={() => setModalOpen(true)}>
            <FiPlus size={16} /> New Request
          </button>
        }
      />

      <div className="card">
        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : leaves?.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-ink-200 text-left text-xs text-ink-500">
                  <th className="pb-2 pr-4 font-medium">Type</th>
                  <th className="pb-2 pr-4 font-medium">Start</th>
                  <th className="pb-2 pr-4 font-medium">End</th>
                  <th className="pb-2 pr-4 font-medium">Days</th>
                  <th className="pb-2 pr-4 font-medium">Status</th>
                  <th className="pb-2 pr-4 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-200">
                {leaves.map((l) => (
                  <tr key={l._id}>
                    <td className="py-3 pr-4 font-medium text-ink-900">{l.leaveType}</td>
                    <td className="py-3 pr-4 text-ink-700">{formatDate(l.startDate)}</td>
                    <td className="py-3 pr-4 text-ink-700">{formatDate(l.endDate)}</td>
                    <td className="py-3 pr-4 text-ink-700">{l.days}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={l.status} />
                    </td>
                    <td className="py-3 pr-4">
                      {l.status === "Pending" && (
                        <button
                          onClick={() => handleCancel(l._id)}
                          className="text-danger hover:underline"
                          title="Cancel request"
                        >
                          <FiTrash2 size={15} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            icon={FiCalendar}
            title="No leave requests yet"
            description="Submit a request when you need time off."
            action={
              <button className="btn-primary" onClick={() => setModalOpen(true)}>
                <FiPlus size={16} /> New Request
              </button>
            }
          />
        )}
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Request Leave"
        footer={
          <>
            <button className="btn-secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </button>
            <button form="leave-form" type="submit" disabled={submitting} className="btn-primary">
              {submitting ? "Submitting..." : "Submit Request"}
            </button>
          </>
        }
      >
        <form id="leave-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="label">Leave Type</label>
            <select className="input" {...register("leaveType", { required: "Required" })}>
              {LEAVE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label">Start Date</label>
              <input
                type="date"
                className="input"
                {...register("startDate", { required: "Required" })}
              />
              {errors.startDate && <p className="mt-1 text-xs text-danger">{errors.startDate.message}</p>}
            </div>
            <div>
              <label className="label">End Date</label>
              <input
                type="date"
                className="input"
                {...register("endDate", { required: "Required" })}
              />
              {errors.endDate && <p className="mt-1 text-xs text-danger">{errors.endDate.message}</p>}
            </div>
          </div>

          <div>
            <label className="label">Reason</label>
            <textarea
              rows={3}
              className="input"
              placeholder="Briefly describe your reason for leave"
              {...register("reason", { required: "Reason is required" })}
            />
            {errors.reason && <p className="mt-1 text-xs text-danger">{errors.reason.message}</p>}
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default LeavesPage;
