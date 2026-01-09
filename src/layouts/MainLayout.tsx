import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";


const MainLayout = () => {
  return (
    <div style={{ width: "100vw", minHeight: "100vh" }}>
      {/* Header */}
      <Header />

      {/* Body */}
      <div style={{ display: "flex", minHeight: "calc(100vh - 60px)" }}>
        {/* Sidebar */}
        <Sidebar />

        {/* Page Content */}
        <main
          style={{
            flex: 1,
            padding: "24px",
            background: "#f8fafc",
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
