const Loader = ({ label = "Loading...", fullHeight = false }) => (
  <div className={`flex flex-col items-center justify-center gap-3 py-10 ${fullHeight ? "h-full" : ""}`}>
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-200 border-t-primary-600" />
    <p className="text-sm text-ink-500">{label}</p>
  </div>
);

export default Loader;
