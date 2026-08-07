import { useEffect, useState } from "react";
import api from "../services/api";
import WorkOrderModal from "../components/WorkOrderModal";

import {
  FaPlus,
  FaSearch,
  FaSyncAlt,
  FaEdit,
  FaTrash,
  FaEye,
} from "react-icons/fa";

function WorkOrders() {
  const [workOrders, setWorkOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [selectedWorkOrder, setSelectedWorkOrder] = useState(null);
  const [viewOrder, setViewOrder] = useState(null);

  const [search, setSearch] = useState("");

  useEffect(() => {
    loadWorkOrders();
  }, []);

  useEffect(() => {
    const data = workOrders.filter((item) => {
      const title = item.title?.toLowerCase() || "";
      const customer = item.customer?.fullName?.toLowerCase() || "";
      const technician = item.technician?.fullName?.toLowerCase() || "";
      const status = item.status?.toLowerCase() || "";

      return (
        title.includes(search.toLowerCase()) ||
        customer.includes(search.toLowerCase()) ||
        technician.includes(search.toLowerCase()) ||
        status.includes(search.toLowerCase())
      );
    });

    setFilteredOrders(data);
  }, [search, workOrders]);

  const loadWorkOrders = async () => {
    try {
      const response = await api.get("/work-orders");
      setWorkOrders(response.data);
      setFilteredOrders(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleAdd = () => {
    setSelectedWorkOrder(null);
    setShowModal(true);
  };

  const handleEdit = (workOrder) => {
    setSelectedWorkOrder(workOrder);
    setShowModal(true);
  };

  const handleView = (workOrder) => {
    setViewOrder(workOrder);
  };

  const handleSave = async (workOrder) => {
    try {
      if (selectedWorkOrder) {
        await api.put(
          `/work-orders/${selectedWorkOrder.workOrderId}`,
          workOrder
        );
      } else {
        await api.post("/work-orders", workOrder);
      }

      setShowModal(false);
      loadWorkOrders();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this Work Order?")) return;

    try {
      await api.delete(`/work-orders/${id}`);
      loadWorkOrders();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container-fluid mt-4">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2 className="fw-bold">
          Work Orders
        </h2>

        <button
          className="btn btn-primary"
          onClick={handleAdd}
        >
          <FaPlus className="me-2" />
          Add Work Order
        </button>

      </div>

      <div className="card shadow border-0 mb-4">

        <div className="card-body">

          <div className="input-group">

            <span className="input-group-text">
              <FaSearch />
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Search Work Orders..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="btn btn-success"
              onClick={loadWorkOrders}
            >
              <FaSyncAlt />
            </button>

          </div>

        </div>

      </div>

      <div className="table-responsive">

        <table className="table table-hover table-bordered align-middle">

          <thead className="table-dark">

            <tr>

              <th>ID</th>
              <th>Title</th>
              <th>Customer</th>
              <th>Technician</th>
              <th>Service</th>
              <th>Priority</th>
              <th>Status</th>
              <th width="220">Actions</th>

            </tr>

          </thead>

          <tbody>
                        {filteredOrders.length > 0 ? (

              filteredOrders.map((workOrder) => (

                <tr key={workOrder.workOrderId}>

                  <td>{workOrder.workOrderId}</td>

                  <td className="fw-semibold">
                    {workOrder.title}
                  </td>

                  <td>
                    {workOrder.customer?.fullName}
                  </td>

                  <td>
                    {workOrder.technician?.fullName}
                  </td>

                  <td>
                    {workOrder.service?.serviceName}
                  </td>

                  <td>

                    {workOrder.priority === "LOW" && (
                      <span className="badge bg-success">
                        LOW
                      </span>
                    )}

                    {workOrder.priority === "MEDIUM" && (
                      <span className="badge bg-warning text-dark">
                        MEDIUM
                      </span>
                    )}

                    {workOrder.priority === "HIGH" && (
                      <span className="badge bg-danger">
                        HIGH
                      </span>
                    )}

                    {workOrder.priority === "URGENT" && (
                      <span className="badge bg-dark">
                        URGENT
                      </span>
                    )}

                  </td>

                  <td>

                    {workOrder.status === "PENDING" && (
                      <span className="badge bg-warning text-dark">
                        Pending
                      </span>
                    )}

                    {workOrder.status === "ASSIGNED" && (
                      <span className="badge bg-info">
                        Assigned
                      </span>
                    )}

                    {workOrder.status === "IN_PROGRESS" && (
                      <span className="badge bg-primary">
                        In Progress
                      </span>
                    )}

                    {workOrder.status === "COMPLETED" && (
                      <span className="badge bg-success">
                        Completed
                      </span>
                    )}

                    {workOrder.status === "CANCELLED" && (
                      <span className="badge bg-danger">
                        Cancelled
                      </span>
                    )}

                  </td>

                  <td>

                    <button
                      className="btn btn-info btn-sm me-2"
                      onClick={() => handleView(workOrder)}
                    >
                      <FaEye />
                    </button>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(workOrder)}
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(workOrder.workOrderId)
                      }
                    >
                      <FaTrash />
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="8"
                  className="text-center py-4"
                >
                  No Work Orders Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>
            <WorkOrderModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onSave={handleSave}
        workOrder={selectedWorkOrder}
      />

      {viewOrder && (

        <div
          className="modal d-block"
          style={{
            background: "rgba(0,0,0,.5)",
          }}
        >

          <div className="modal-dialog modal-lg">

            <div className="modal-content">

              <div className="modal-header">

                <h5 className="fw-bold">
                  Work Order Details
                </h5>

                <button
                  className="btn-close"
                  onClick={() => setViewOrder(null)}
                ></button>

              </div>

              <div className="modal-body">

                <div className="row">

                  <div className="col-md-6 mb-3">
                    <strong>ID :</strong><br />
                    {viewOrder.workOrderId}
                  </div>

                  <div className="col-md-6 mb-3">
                    <strong>Title :</strong><br />
                    {viewOrder.title}
                  </div>

                  <div className="col-md-6 mb-3">
                    <strong>Customer :</strong><br />
                    {viewOrder.customer?.fullName}
                  </div>

                  <div className="col-md-6 mb-3">
                    <strong>Technician :</strong><br />
                    {viewOrder.technician?.fullName}
                  </div>

                  <div className="col-md-6 mb-3">
                    <strong>Service :</strong><br />
                    {viewOrder.service?.serviceName}
                  </div>

                  <div className="col-md-6 mb-3">
                    <strong>Priority :</strong><br />
                    {viewOrder.priority}
                  </div>

                  <div className="col-md-6 mb-3">
                    <strong>Status :</strong><br />
                    {viewOrder.status}
                  </div>

                  <div className="col-md-6 mb-3">
                    <strong>Scheduled :</strong><br />
                    {viewOrder.scheduledDate || "-"}
                  </div>

                  <div className="col-md-12 mb-3">
                    <strong>Description :</strong><br />
                    {viewOrder.description}
                  </div>

                </div>

              </div>

              <div className="modal-footer">

                <button
                  className="btn btn-secondary"
                  onClick={() => setViewOrder(null)}
                >
                  Close
                </button>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>

  );

}
export default WorkOrders;