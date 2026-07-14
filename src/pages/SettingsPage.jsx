import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { FiLock, FiGlobe, FiMoon, FiLogOut } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import authService from "../services/authService";
import PageHeader from "../components/ui/PageHeader";

const SettingsPage = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [language, setLanguage] = useState("English");
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmitPassword = async (values) => {
    if (values.newPassword !== values.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setSubmitting(true);
    try {
      await authService.changePassword(
        values.currentPassword,
        values.newPassword,
      );
      toast.success("Password updated successfully");
      reset();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Customize your HR Flow account." />
      {/* password  */}
      <div className="card max-w-xl">
        <div className="mb-4 flex items-center gap-2">
          <FiLock className="text-primary-600" />
          <h2 className="font-semibold text-ink-900">Change Password</h2>
        </div>
        {/* changePassword */}
        <form onSubmit={handleSubmit(onSubmitPassword)} className="space-y-4">
          {/* **Current** */}
          <div>
            <label className="label">Current Password</label>
            <input
              type="password"
              className="input"
              {...register("currentPassword", { required: "Required" })}
            />
            {errors.currentPassword && (
              <p className="mt-1 text-xs text-danger">
                {errors.currentPassword.message}
              </p>
            )}
          </div>
          {/* **New** */}
          <div>
            <label className="label">New Password</label>
            <input
              type="password"
              className="input"
              {...register("newPassword", {
                required: "Required",
                minLength: { value: 6, message: "Minimum 6 characters" },
              })}
            />
            {errors.newPassword && (
              <p className="mt-1 text-xs text-danger">
                {errors.newPassword.message}
              </p>
            )}
          </div>
          {/* **Confirm** */}
          <div>
            <label className="label">Confirm Password</label>

            <input
              type="password"
              className="input"
              {...register("confirmPassword", {
                required: "Required",
              })}
            />

            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-danger">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
          <button type="submit" disabled={submitting} className="btn-primary">
            {submitting ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>

      {/* <div className="card max-w-xl">
        <div className="mb-4 flex items-center gap-2">
          <FiGlobe className="text-primary-600" />
          <h2 className="font-semibold text-ink-900">Language</h2>
        </div>
        <select
          className="input max-w-xs"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option>English</option>
          <option>Arabic</option>
        </select>
      </div> */}
      {/* 
      <div className="card max-w-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FiMoon className="text-primary-600" />
            <div>
              <h2 className="font-semibold text-ink-900">Dark Mode</h2>
              <p className="text-sm text-ink-500">
                Switch to a darker color theme
              </p>
            </div>
          </div>
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            className={`h-6 w-11 shrink-0 rounded-full transition-colors ${
              darkMode ? "bg-primary-600" : "bg-ink-200"
            }`}
          >
            <span
              className={`block h-5 w-5 translate-y-0.5 rounded-full bg-white shadow transition-transform ${
                darkMode ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>
      </div> */}

      <div className="card max-w-xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-ink-900">Logout</h2>
            <p className="text-sm text-ink-500">
              Sign out of your account on this device
            </p>
          </div>
          <button
            className="btn-danger"
            onClick={() => {
              const confirmLogout = window.confirm(
                "Are you sure you want to logout?",
              );

              if (confirmLogout) {
                handleLogout();
              }
            }}
          >
            <FiLogOut size={16} /> Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
