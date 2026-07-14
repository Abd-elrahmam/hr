import { createContext, useContext, useEffect, useState, useCallback } from "react";
import authService from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      const token = localStorage.getItem("hr_token");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const me = await authService.getMe();
        setEmployee(me);
      } catch {
        localStorage.removeItem("hr_token");
        localStorage.removeItem("hr_employee");
      } finally {
        setLoading(false);
      }
    };
    bootstrap();
  }, []);

  const login = useCallback(async (email, password) => {
    const { employee: emp, token } = await authService.login(email, password);
    localStorage.setItem("hr_token", token);
    localStorage.setItem("hr_employee", JSON.stringify(emp));
    setEmployee(emp);
    return emp;
  }, []);

  const register = useCallback(async (payload) => {
    const { employee: emp, token } = await authService.register(payload);
    localStorage.setItem("hr_token", token);
    localStorage.setItem("hr_employee", JSON.stringify(emp));
    setEmployee(emp);
    return emp;
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      localStorage.removeItem("hr_token");
      localStorage.removeItem("hr_employee");
      setEmployee(null);
    }
  }, []);

  const updateLocalEmployee = useCallback((partial) => {
    setEmployee((prev) => {
      const next = { ...prev, ...partial };
      localStorage.setItem("hr_employee", JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        employee,
        loading,
        isAuthenticated: !!employee,
        login,
        register,
        logout,
        updateLocalEmployee,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};
