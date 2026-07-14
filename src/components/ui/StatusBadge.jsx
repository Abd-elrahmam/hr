const STATUS_STYLES = {
  Present: "badge-success",
  Approved: "badge-success",
  Completed: "badge-success",
  Late: "badge-warning",
  Pending: "badge-warning",
  "In Progress": "badge-warning",
  "Half Day": "badge-warning",
  Absent: "badge-danger",
  Rejected: "badge-danger",
  "On Leave": "badge-neutral",
};

const StatusBadge = ({ status }) => {
  const className = STATUS_STYLES[status] || "badge-neutral";
  return <span className={className}>{status}</span>;
};

export default StatusBadge;
