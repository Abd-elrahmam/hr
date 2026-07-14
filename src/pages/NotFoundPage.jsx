
import { FiClock } from "react-icons/fi";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="mb-4 rounded-full bg-primary-100 p-5 text-primary-600">
        <FiClock size={36} />
      </div>
      <h2 className="text-3xl font-bold">Coming Soon</h2>
      <p className="mt-2 text-gray-500">
        This feature will be available in a future release.
      </p>
    </div>
  );
}