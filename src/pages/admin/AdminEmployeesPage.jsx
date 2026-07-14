import { useEffect, useState } from "react";
import axios from "axios";
import { FiPlus, FiTrash2, FiUserCheck, FiUserX } from "react-icons/fi";

export default function AdminEmployeesPage() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    department: "",
    position: "",
    phone: "",
  });
  const addEmployee = async () => {
    if (form.password !== form.confirmPassword) {
      alert("كلمتا المرور غير متطابقتين");
      return;
    }

    const { confirmPassword, ...payload } = form;

    const res = await axios.post(
      "http://localhost:5000/api/admin/employees",
      payload,
      { withCredentials: true },
    );

    setEmployees((prev) => [...prev, res.data.data]);
    setShowForm(false);
    setForm({
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      department: "",
      position: "",
      phone: "",
    });
  };
  const [employees, setEmployees] = useState([]);
  const deleteEmployee = async (id) => {
    if (!window.confirm("فكر قبل ما تمسح ملف ابن الشركة")) {
      return;
    }
    await axios.delete(`http://localhost:5000/api/admin/employees/${id}`, {
      withCredentials: true,
    });

    setEmployees((prev) => prev.filter((e) => e._id !== id));
  };

  const toggleActive = async (id) => {
    await axios.put(
      `http://localhost:5000/api/admin/employees/${id}/toggle-active`,
      {},
      { withCredentials: true },
    );

    setEmployees((prev) =>
      prev.map((e) => (e._id === id ? { ...e, isActive: !e.isActive } : e)),
    );
  };
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/admin/employees", {
        withCredentials: true,
      })
      .then((res) => setEmployees(res.data.data))
      .catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Employees</h1>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-white"
        >
          <FiPlus />
          Add Employee
        </button>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="min-w-full">
          <thead>
            <tr className="border-b">
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Position</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp._id} className="border-b">
                <td className="p-3">{emp.fullName}</td>
                <td className="p-3">{emp.email}</td>
                <td className="p-3">{emp.position}</td>
                <td className="p-3">{emp.isActive ? "Active" : "Inactive"}</td>
                <td className="p-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleActive(emp._id)}
                      className={`rounded-lg p-2 text-white transition ${
                        emp.isActive
                          ? "bg-green-600 hover:bg-green-700"
                          : "bg-yellow-500 hover:bg-yellow-600"
                      }`}
                      title={emp.isActive ? "Deactivate" : "Activate"}
                    >
                      {emp.isActive ? (
                        <FiUserCheck size={18} />
                      ) : (
                        <FiUserX size={18} />
                      )}
                    </button>
                    <button
                      onClick={() => deleteEmployee(emp._id)}
                      className="rounded-lg bg-red-600 p-2 text-white hover:bg-red-700"
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-8 shadow-2xl">
            <h2 className="mb-6 text-2xl font-bold text-gray-800">
              Add Employee
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium">
                  Full Name
                </label>
                <input
                  className="w-full border p-2 rounded"
                  placeholder="Name"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Email</label>
                <input
                  className="w-full border p-2 rounded"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Password
                </label>
                <input
                  className="w-full border p-2 rounded"
                  type="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Confirm Password
                </label>
                <input
                  className="w-full border p-2 rounded"
                  type="password"
                  placeholder="Confirm Password"
                  value={form.confirmPassword}
                  onChange={(e) =>
                    setForm({ ...form, confirmPassword: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Role</label>
                <select
                  className="w-full rounded-lg border p-2"
                  value={form.role || "employee"}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                >
                  <option value="employee">Employee</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Department
                </label>
                <input
                  className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Department"
                  value={form.department}
                  onChange={(e) =>
                    setForm({ ...form, department: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Position
                </label>
                <input
                  className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Position"
                  value={form.position}
                  onChange={(e) =>
                    setForm({ ...form, position: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">Phone</label>
                <input
                  className="w-full rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                className="rounded-lg border px-5 py-2 hover:bg-gray-50"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button
                className="rounded-lg bg-primary-600 px-5 py-2 text-white hover:bg-primary-700"
                onClick={addEmployee}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    
    </div>
  );
}
