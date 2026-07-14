const EmptyState = ({ icon: Icon, title, description, action }) => (
  <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-ink-200 py-12 text-center px-4">
    {Icon && (
      <div className="mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-primary-50 text-primary-600">
        <Icon size={22} />
      </div>
    )}
    <p className="font-semibold text-ink-900">{title}</p>
    {description && <p className="max-w-xs text-sm text-ink-500">{description}</p>}
    {action && <div className="mt-2">{action}</div>}
  </div>
);

export default EmptyState;
