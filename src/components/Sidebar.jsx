import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaUserCog,
  FaTools,
  FaClipboardList,
  FaChartBar,
  FaSignOutAlt
} from "react-icons/fa";

function Sidebar() {
  return (
    <div
      style={{
        width: "240px",
        height: "100vh",
        background: "#111827",
        color: "#fff",
        position: "fixed",
        left: 0,
        top: 0,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: "2px 0 12px rgba(0,0,0,0.2)"
      }}
    >
      <div>
        <h2
          style={{
            textAlign: "center",
            padding: "25px 0",
            fontWeight: "bold",
            borderBottom: "1px solid #2d3748"
          }}
        >
          Keystone
        </h2>

        <div style={{ padding: "15px" }}>

          <NavLink
            to="/dashboard"
            className="nav-link text-white mb-2"
            style={linkStyle}
          >
            <FaTachometerAlt /> Dashboard
          </NavLink>

          <NavLink
            to="/customers"
            className="nav-link text-white mb-2"
            style={linkStyle}
          >
            <FaUsers /> Customers
          </NavLink>

          <NavLink
            to="/technicians"
            className="nav-link text-white mb-2"
            style={linkStyle}
          >
            <FaUserCog /> Technicians
          </NavLink>

          <NavLink
            to="/services"
            className="nav-link text-white mb-2"
            style={linkStyle}
          >
            <FaTools /> Services
          </NavLink>

          <NavLink
            to="/workorders"
            className="nav-link text-white mb-2"
            style={linkStyle}
          >
            <FaClipboardList /> Work Orders
          </NavLink>

          <NavLink
            to="/reports"
            className="nav-link text-white mb-2"
            style={linkStyle}
          >
            <FaChartBar /> Reports
          </NavLink>

        </div>
      </div>

      <div style={{ padding: "15px" }}>
        <button
          className="btn btn-danger w-100"
        >
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </div>
  );
}

const linkStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "12px 15px",
  borderRadius: "10px",
  textDecoration: "none",
  fontSize: "16px",
  transition: "0.3s",
  background: "transparent"
};

export default Sidebar;