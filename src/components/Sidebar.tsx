import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside
      style={{
        width: "220px",
        background: "#020617",
        color: "#fff",
        padding: "24px",
        boxSizing: "border-box",
      }}
    >
      <nav>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>
            <Link
              to="/dashboard"
              style={{ color: "#fff", textDecoration: "none" }}
            >
              Dashboard
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
