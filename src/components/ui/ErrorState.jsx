import { FiAlertTriangle, FiRefreshCw } from "react-icons/fi";

const ErrorState = ({ message = "Something went wrong.", onRetry }) => (
  <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-danger-light bg-danger-light/40 py-10 text-center px-4">
    <FiAlertTriangle className="text-danger" size={24} />
    <p className="text-sm font-medium text-danger-dark">{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="btn-secondary">
        <FiRefreshCw size={14} /> Try again
      </button>
    )}
  </div>
);

export default ErrorState;
