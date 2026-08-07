import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import CustomerLogin from "./pages/CustomerLogin";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Technicians from "./pages/Technicians";
import Services from "./pages/Services";
import WorkOrders from "./pages/WorkOrders";
import Reports from "./pages/Reports";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>

      {/* Customer Website */}
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      {/* <Route path="/customer-login" element={<CustomerLogin />} /> */}

      {/* Admin Login */}
      <Route path="/admin-login" element={<Login />} />
      <Route path="/customer-login" element={<CustomerLogin />} />

      {/* Admin Panel */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/customers"
        element={
          <ProtectedRoute>
            <Layout>
              <Customers />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/technicians"
        element={
          <ProtectedRoute>
            <Layout>
              <Technicians />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/services"
        element={
          <ProtectedRoute>
            <Layout>
              <Services />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/workorders"
        element={
          <ProtectedRoute>
            <Layout>
              <WorkOrders />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/reports"
        element={
          <ProtectedRoute>
            <Layout>
              <Reports />
            </Layout>
          </ProtectedRoute>
        }
      />

    </Routes>
  );
}

export default App;