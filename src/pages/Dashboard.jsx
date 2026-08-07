import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

import {
  FaUsers,
  FaUserCog,
  FaTools,
  FaClipboardList,
  FaClock,
  FaCheckCircle,
  FaPlus,
  FaArrowRight,
  FaChartLine,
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

      const response =
        await api.get("/reports/summary");

      setDashboard(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const loadRecentOrders = async () => {

    try {

      const response =
        await api.get("/work-orders");

      setRecentOrders(
        response.data.slice(0, 5)
      );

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

  const COLORS = [
    "#ffc107",
    "#198754",
  ];

  const completionRate =
    dashboard.totalWorkOrders > 0
      ? Math.round(
          (dashboard.completedWorkOrders /
            dashboard.totalWorkOrders) *
            100
        )
      : 0;

  return (<div className="container-fluid">

  <div className="d-flex justify-content-between align-items-center mb-4">

    <div>

      <h2 className="fw-bold mb-1">
        Dashboard
      </h2>

      <p className="text-muted mb-0">
        Welcome back! Here's your business overview.
      </p>

    </div>

    <div className="d-flex gap-2">

      <Link
        to="/customers"
        className="btn btn-primary"
      >
        <FaPlus className="me-2" />
        Customer
      </Link>

      <Link
        to="/technicians"
        className="btn btn-success"
      >
        <FaPlus className="me-2" />
        Technician
      </Link>

      <Link
        to="/workorders"
        className="btn btn-warning text-dark"
      >
        <FaPlus className="me-2" />
        Work Order
      </Link>

    </div>

  </div>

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
      title="Pending Orders"
      value={dashboard.pendingWorkOrders}
      color="#ffc107"
      icon={<FaClock size={34} />}
    />

    <DashboardCard
      title="Completed Orders"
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
            <FaChartLine className="me-2 text-primary" />
            System Overview
          </h5>

          <ResponsiveContainer
            width="100%"
            height={320}
          >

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

          <ResponsiveContainer
            width="100%"
            height={320}
          >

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

  </div>      {/* Recent Work Orders */}

      <div className="row mt-5">

        <div className="col-lg-8">

          <div className="card border-0 shadow-lg">

            <div className="card-body">

              <div className="d-flex justify-content-between align-items-center mb-3">

                <h5 className="fw-bold">
                  Recent Work Orders
                </h5>

                <Link
                  to="/workorders"
                  className="btn btn-outline-primary btn-sm"
                >
                  View All
                  <FaArrowRight className="ms-2" />
                </Link>

              </div>

              <div className="table-responsive">

                <table className="table table-hover align-middle">

                  <thead className="table-dark">

                    <tr>

                      <th>ID</th>
                      <th>Title</th>
                      <th>Customer</th>
                      <th>Status</th>

                    </tr>

                  </thead>

                  <tbody>

                    {recentOrders.length > 0 ? (

                      recentOrders.map((order) => (

                        <tr key={order.workOrderId}>

                          <td>{order.workOrderId}</td>

                          <td>{order.title}</td>

                          <td>
                            {order.customer?.fullName}
                          </td>

                          <td>

                            <span
                              className={`badge ${
                                order.status === "COMPLETED"
                                  ? "bg-success"
                                  : order.status === "IN_PROGRESS"
                                  ? "bg-primary"
                                  : "bg-warning text-dark"
                              }`}
                            >
                              {order.status}
                            </span>

                          </td>

                        </tr>

                      ))

                    ) : (

                      <tr>

                        <td
                          colSpan="4"
                          className="text-center"
                        >
                          No Recent Work Orders
                        </td>

                      </tr>

                    )}

                  </tbody>

                </table>

              </div>

            </div>

          </div>

        </div>

        <div className="col-lg-4">

          <div className="card border-0 shadow-lg">

            <div className="card-body">

              <h5 className="fw-bold mb-4">
                System Performance
              </h5>

              <p className="mb-2">
                Completed Orders
              </p>

              <div className="progress mb-4" style={{ height: "22px" }}>

                <div
                  className="progress-bar bg-success"
                  role="progressbar"
                  style={{
                    width: `${completionRate}%`,
                  }}
                >
                  {completionRate}%
                </div>

              </div>

              <hr />

              <div className="d-flex justify-content-between">

                <span>Total Orders</span>

                <strong>
                  {dashboard.totalWorkOrders}
                </strong>

              </div>

              <div className="d-flex justify-content-between mt-3">

                <span>Pending</span>

                <strong className="text-warning">
                  {dashboard.pendingWorkOrders}
                </strong>

              </div>

              <div className="d-flex justify-content-between mt-3">

                <span>Completed</span>

                <strong className="text-success">
                  {dashboard.completedWorkOrders}
                </strong>

              </div>

            </div>

          </div>

        </div>

      </div></div>

);

}

function DashboardCard({

  title,
  value,
  color,
  icon,

}) {

  return (

    <div className="col-xl-4 col-lg-4 col-md-6">

      <div
        className="card border-0 shadow-lg h-100"
        style={{
          borderRadius: "18px",
          transition: "0.3s",
          cursor: "pointer",
          overflow: "hidden",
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
                letterSpacing: ".5px",
              }}
            >
              {title}
            </h6>

            <h1
              className="fw-bold mb-0"
              style={{
                fontSize: "42px",
              }}
            >
              {value}
            </h1>

          </div>

          <div
            style={{
              width: "78px",
              height: "78px",
              borderRadius: "50%",
              background: color,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#fff",
              boxShadow: "0 10px 25px rgba(0,0,0,.15)",
            }}
          >
            {icon}
          </div>

        </div>

        <div
          style={{
            height: "6px",
            background: color,
          }}
        ></div>

      </div>

    </div>

  );

}

export default Dashboard;