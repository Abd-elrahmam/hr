import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FiEdit2, FiSave, FiX } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import employeeService from "../services/employeeService";
import PageHeader from "../components/ui/PageHeader";
import Avatar from "../components/ui/Avatar";
import { formatDate } from "../utils/formatters";

const READ_ONLY_FIELDS = [
  { key: "employeeId", label: "Employee ID" },
  { key: "email", label: "Email" },
  { key: "department", label: "Department" },
  { key: "position", label: "Position" },
  { key: "manager", label: "Manager" },
];

const ProfilePage = () => {
  const { employee, updateLocalEmployee } = useAuth();
  const [editing, setEditing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      phone: employee?.phone || "",
    },
  });
  const onSubmit = async (values) => {
    setSubmitting(true);
    try {
      const updated = await employeeService.updateProfile(values);
      updateLocalEmployee(updated);
      toast.success("Profile updated successfully");
      setEditing(false);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  };
  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    try {
      const updatedEmployee = await employeeService.uploadPhoto(file);

      updateLocalEmployee(updatedEmployee);

      toast.success("Profile photo updated");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div>
      <PageHeader
        title="My Profile"
        actions={
          !editing && (
            <button className="btn-secondary" onClick={() => setEditing(true)}>
              <FiEdit2 size={14} /> Edit Profile
            </button>
          )
        }
      />

      <div className="card">
        <div className="mb-6 flex items-center gap-4">
          <div className="relative">
            <Avatar
              name={employee?.fullName}
              photo={
                employee?.photo ? `http://localhost:5000${employee.photo}` : ""
              }
              size="xl"
            />

            {editing && (
              <>
                <button
                  type="button"
                  onClick={() => fileInputRef.current.click()}
                  className="absolute bottom-0 right-0 rounded-full bg-primary-600 p-2 text-white shadow-lg hover:bg-primary-700"
                >
                  📷
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoChange}
                />
              </>
            )}
          </div>
          <div>
            <h2 className="text-lg font-bold text-ink-900">
              {employee?.fullName}
            </h2>
            <p className="text-sm text-ink-500">
              {employee?.position} · {employee?.department}
            </p>
            <p className="text-xs text-ink-500">
              Hired {formatDate(employee?.hireDate)}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {READ_ONLY_FIELDS.map((f) => (
              <div key={f.key}>
                <label className="label">{f.label}</label>
                <p className="input bg-ink-50 text-ink-500">
                  {employee?.[f.key] || "-"}
                </p>
              </div>
            ))}

            <div>
              <label className="label">Full Name</label>
              <p className="input bg-ink-50 text-ink-500">
                {employee?.fullName}
              </p>
            </div>

            <div>
              <label className="label">Phone</label>
              {editing ? (
                <input className="input" {...register("phone")} />
              ) : (
                <p className="input bg-ink-50 text-ink-500">
                  {employee?.phone || "-"}
                </p>
              )}
            </div>
          </div>

          {editing && (
            <div className="mt-6 flex gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary"
              >
                <FiSave size={16} /> {submitting ? "Saving..." : "Save Changes"}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  reset();
                  setEditing(false);
                }}
              >
                <FiX size={16} /> Cancel
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
