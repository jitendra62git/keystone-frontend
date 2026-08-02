import { useEffect, useState } from "react";
import api from "../services/api";
import WorkOrderModal from "../components/WorkOrderModal";

function WorkOrders() {

    const [workOrders, setWorkOrders] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedWorkOrder, setSelectedWorkOrder] = useState(null);

    useEffect(() => {
        loadWorkOrders();
    }, []);

    const loadWorkOrders = async () => {
        try {
            const response = await api.get("/work-orders");
            setWorkOrders(response.data);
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

        if (!window.confirm("Delete this Work Order?"))
            return;

        try {

            await api.delete(`/work-orders/${id}`);

            loadWorkOrders();

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container mt-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>Work Orders</h2>

                <button
                    className="btn btn-primary"
                    onClick={handleAdd}
                >
                    Add Work Order
                </button>

            </div>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Title</th>
                        <th>Customer</th>
                        <th>Technician</th>
                        <th>Service</th>
                        <th>Priority</th>
                        <th>Status</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {workOrders.length > 0 ? (

                        workOrders.map((workOrder) => (

                            <tr key={workOrder.workOrderId}>

                                <td>{workOrder.workOrderId}</td>

                                <td>{workOrder.title}</td>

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
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => handleEdit(workOrder)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(workOrder.workOrderId)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    ) : (

                        <tr>

                            <td
                                colSpan="8"
                                className="text-center"
                            >
                                No Work Orders Found
                            </td>

                        </tr>

                    )}

                </tbody>

            </table>

            <WorkOrderModal
                show={showModal}
                onClose={() => setShowModal(false)}
                onSave={handleSave}
                workOrder={selectedWorkOrder}
            />

        </div>

    );

}

export default WorkOrders;