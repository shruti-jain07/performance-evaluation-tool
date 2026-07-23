import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [employee, setEmployee] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    const savedEmployee = localStorage.getItem("employee");

    if (savedEmployee) {
      setEmployee(JSON.parse(savedEmployee));
    }
  }, []);

  const login = (token, employee) => {
    localStorage.setItem("token", token);
    localStorage.setItem("employee", JSON.stringify(employee));

    setToken(token);
    setEmployee(employee);
  };

  const logout = () => {
    localStorage.clear();

    setToken(null);
    setEmployee(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        employee,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
