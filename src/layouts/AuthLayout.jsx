const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="flex min-h-screen">
      <div className="flex w-full flex-col justify-center px-6 py-12 sm:px-10 lg:w-1/2 lg:px-16">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-600 text-sm font-bold text-white">
              HR
            </div>
            <span className="text-lg font-bold text-ink-900">HR Flow</span>
          </div>
          <h1 className="text-2xl font-bold text-ink-900">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-ink-500">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>

      <div className="hidden w-1/2 bg-gradient-to-br from-primary-600 to-primary-800 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div />
        <div className="max-w-md">
          <p className="text-2xl font-semibold leading-snug text-white">
            "Everything about attendance, leave, and tasks — in one clean, modern portal."
          </p>
          <p className="mt-4 text-sm text-primary-100">Employee Self-Service · HR Management System</p>
        </div>
        <div className="text-xs text-primary-200">HR Flow </div>
      </div>
    </div>
  );
};

export default AuthLayout;
