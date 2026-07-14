const COLOR_MAP = {
  blue: "bg-primary-50 text-primary-600",
  green: "bg-success-light text-success-dark",
  orange: "bg-warning-light text-warning-dark",
  red: "bg-danger-light text-danger-dark",
};

const StatCard = ({ icon: Icon, label, value, color = "blue", suffix }) => (
  <div className="card flex items-center gap-4">
    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${COLOR_MAP[color]}`}>
      <Icon size={22} />
    </div>
    <div>
      <p className="text-xs font-medium text-ink-500">{label}</p>
      <p className="text-xl font-bold text-ink-900">
        {value}
        {suffix && <span className="ml-1 text-sm font-medium text-ink-500">{suffix}</span>}
      </p>
    </div>
  </div>
);

export default StatCard;
