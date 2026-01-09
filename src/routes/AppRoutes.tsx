import { Routes, Route, Navigate } from "react-router-dom";
import { useAppSelector } from "../hooks/useAppSelector";
import Login from "../pages/Login";
import MainLayout from "../layouts/MainLayout";
import Dashboard from "../pages/Dashboard";


const AppRoutes = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  return (
    <Routes>
      {/* Auth Routes (NO LAYOUT) */}
      <Route
        path="/login"
        element={!isAuthenticated ? <Login/> : <Navigate to="/dashboard" />}
      />

      {/* Protected Routes (WITH LAYOUT) */}
      <Route
        element={isAuthenticated ? <MainLayout/> : <Navigate to="/login" />}
      >
        <Route path="/dashboard" element={<Dashboard/>} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
};

export default AppRoutes;
