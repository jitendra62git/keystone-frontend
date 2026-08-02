import { useEffect, useState } from "react";
import api from "../services/api";

import {
  FaUsers,
  FaUserCog,
  FaTools,
  FaClipboardList,
  FaClock,
  FaCheckCircle,
} from "react-icons/fa";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

function Dashboard() {
  const [dashboard, setDashboard] = useState({
    
    totalCustomers: 0,
    totalTechnicians: 0,
    totalServices: 0,
    totalWorkOrders: 0,
    pendingWorkOrders: 0,
    completedWorkOrders: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    loadDashboard();
    loadRecentOrders();
}, []);

  const loadDashboard = async () => {
    try {
      const response = await api.get("/reports/summary");
      setDashboard(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  const loadRecentOrders = async () => {
  try {
    const response = await api.get("/work-orders");
    setRecentOrders(response.data.slice(0, 5));
  } catch (error) {
    console.log(error);
  }
};

  const barData = [
    {
      name: "Customers",
      value: dashboard.totalCustomers,
    },
    {
      name: "Technicians",
      value: dashboard.totalTechnicians,
    },
    {
      name: "Services",
      value: dashboard.totalServices,
    },
    {
      name: "Orders",
      value: dashboard.totalWorkOrders,
    },
  ];

  const pieData = [
    {
      name: "Pending",
      value: dashboard.pendingWorkOrders,
    },
    {
      name: "Completed",
      value: dashboard.completedWorkOrders,
    },
  ];

  const COLORS = ["#ffc107", "#198754"];

  return (
    <div className="container-fluid">

      <h2 className="fw-bold mb-4">
        Dashboard
      </h2>

      <div className="row g-4">

        <DashboardCard
          title="Total Customers"
          value={dashboard.totalCustomers}
          color="#0d6efd"
          icon={<FaUsers size={34} />}
        />

        <DashboardCard
          title="Total Technicians"
          value={dashboard.totalTechnicians}
          color="#198754"
          icon={<FaUserCog size={34} />}
        />

        <DashboardCard
          title="Total Services"
          value={dashboard.totalServices}
          color="#fd7e14"
          icon={<FaTools size={34} />}
        />

        <DashboardCard
          title="Total Work Orders"
          value={dashboard.totalWorkOrders}
          color="#6f42c1"
          icon={<FaClipboardList size={34} />}
        />

        <DashboardCard
          title="Pending Work Orders"
          value={dashboard.pendingWorkOrders}
          color="#ffc107"
          icon={<FaClock size={34} />}
        />

        <DashboardCard
          title="Completed Work Orders"
          value={dashboard.completedWorkOrders}
          color="#20c997"
          icon={<FaCheckCircle size={34} />}
        />

      </div>

      <div className="row mt-5">

        <div className="col-lg-8">

          <div className="card border-0 shadow-lg">

            <div className="card-body">

              <h5 className="fw-bold mb-4">
                System Overview
              </h5>

              <ResponsiveContainer width="100%" height={320}>

                <BarChart data={barData}>

                  <XAxis dataKey="name" />

                  <YAxis />

                  <Tooltip />

                  <Bar
                    dataKey="value"
                    fill="#0d6efd"
                    radius={[10, 10, 0, 0]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>

        <div className="col-lg-4">

          <div className="card border-0 shadow-lg">

            <div className="card-body">

              <h5 className="fw-bold mb-4">
                Work Order Status
              </h5>

              <ResponsiveContainer width="100%" height={320}>

                <PieChart>

                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={100}
                    label
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />

                  <Legend />

                </PieChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>

      </div>
          </div>

  );
}

function DashboardCard({

  title,
  value,
  color,
  icon,

}) {

  return (

    <div className="col-lg-4 col-md-6">

      <div
        className="card border-0 shadow-lg h-100"
        style={{
          borderRadius: "18px",
          transition: "0.3s",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-6px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
        }}
      >

        <div className="card-body d-flex justify-content-between align-items-center p-4">

          <div>

            <h6
              className="text-muted mb-2"
              style={{
                fontWeight: "600",
              }}
            >
              {title}
            </h6>

            <h1
              className="fw-bold"
              style={{
                fontSize: "42px",
              }}
            >
              {value}
            </h1>

          </div>

          <div
            style={{
              width: "75px",
              height: "75px",
              borderRadius: "50%",
              background: color,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#fff",
            }}
          >
            {icon}
          </div>

        </div>

      </div>
      

    </div>

  );
  
}

export default Dashboard;