import { useEffect, useState } from "react";
import api from "../services/api";

function WorkOrderModal({
    show,
    onClose,
    onSave,
    workOrder
}) {

    const [customers, setCustomers] = useState([]);
    const [technicians, setTechnicians] = useState([]);
    const [services, setServices] = useState([]);

    const [formData, setFormData] = useState({

        customerId: "",
        technicianId: "",
        serviceId: "",

        title: "",
        description: "",

        priority: "LOW",
        status: "PENDING",

        scheduledDate: "",
        completedDate: ""

    });

    useEffect(() => {

        if (show) {

            loadDropdowns();

            if (workOrder) {

                setFormData({

                    customerId:
                        workOrder.customer?.customerId || "",

                    technicianId:
                        workOrder.technician?.technicianId || "",

                    serviceId:
                        workOrder.service?.serviceId || "",

                    title:
                        workOrder.title || "",

                    description:
                        workOrder.description || "",

                    priority:
                        workOrder.priority || "LOW",

                    status:
                        workOrder.status || "PENDING",

                    scheduledDate:
                        workOrder.scheduledDate
                            ? workOrder.scheduledDate.substring(0, 16)
                            : "",

                    completedDate:
                        workOrder.completedDate
                            ? workOrder.completedDate.substring(0, 16)
                            : ""

                });

            } else {

                setFormData({

                    customerId: "",
                    technicianId: "",
                    serviceId: "",

                    title: "",
                    description: "",

                    priority: "LOW",
                    status: "PENDING",

                    scheduledDate: "",
                    completedDate: ""

                });

            }

        }

    }, [show, workOrder]);

    const loadDropdowns = async () => {

        try {

            const customerRes =
                await api.get("/customers");

            const technicianRes =
                await api.get("/technicians");

            const serviceRes =
                await api.get("/services");

            setCustomers(customerRes.data);
            setTechnicians(technicianRes.data);
            setServices(serviceRes.data);

        } catch (error) {

            console.log(error);

        }

    };

    const handleChange = (e) => {

        setFormData({

            ...formData,
            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        const payload = {

            customer: {
                customerId: Number(formData.customerId)
            },

            technician: {
                technicianId: Number(formData.technicianId)
            },

            service: {
                serviceId: Number(formData.serviceId)
            },

            title: formData.title,
            description: formData.description,
            priority: formData.priority,
            status: formData.status,

            scheduledDate:
                formData.scheduledDate || null,

            completedDate:
                formData.completedDate || null

        };

        onSave(payload);

    };

    if (!show) return null;

    return (

        <div
            className="modal d-block"
            style={{
                background: "rgba(0,0,0,.5)"
            }}
        >

            <div className="modal-dialog modal-lg">

                <div className="modal-content">

                    <div className="modal-header">

                        <h5>

                            {workOrder
                                ? "Edit Work Order"
                                : "Add Work Order"}

                        </h5>

                        <button
                            className="btn-close"
                            onClick={onClose}
                        ></button>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="modal-body">

                            <div className="row">
                                                                <div className="col-md-6 mb-3">

                                    <label>Customer</label>

                                    <select
                                        className="form-select"
                                        name="customerId"
                                        value={formData.customerId}
                                        onChange={handleChange}
                                        required
                                    >

                                        <option value="">
                                            Select Customer
                                        </option>

                                        {customers.map((c) => (

                                            <option
                                                key={c.customerId}
                                                value={c.customerId}
                                            >
                                                {c.fullName}
                                            </option>

                                        ))}

                                    </select>

                                </div>


                                <div className="col-md-6 mb-3">

                                    <label>Technician</label>

                                    <select
                                        className="form-select"
                                        name="technicianId"
                                        value={formData.technicianId}
                                        onChange={handleChange}
                                        required
                                    >

                                        <option value="">
                                            Select Technician
                                        </option>

                                        {technicians.map((t) => (

                                            <option
                                                key={t.technicianId}
                                                value={t.technicianId}
                                            >
                                                {t.fullName}
                                            </option>

                                        ))}

                                    </select>

                                </div>


                                <div className="col-md-6 mb-3">

                                    <label>Service</label>

                                    <select
                                        className="form-select"
                                        name="serviceId"
                                        value={formData.serviceId}
                                        onChange={handleChange}
                                        required
                                    >

                                        <option value="">
                                            Select Service
                                        </option>


                                        {services.map((s) => (

                                            <option
                                                key={s.serviceId}
                                                value={s.serviceId}
                                            >
                                                {s.serviceName}
                                            </option>

                                        ))}


                                    </select>

                                </div>


                                <div className="col-md-6 mb-3">

                                    <label>Title</label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>


                                <div className="col-md-12 mb-3">

                                    <label>Description</label>

                                    <textarea
                                        className="form-control"
                                        rows="3"
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                    ></textarea>

                                </div>
                                                                <div className="col-md-6 mb-3">

                                    <label>Priority</label>

                                    <select
                                        className="form-select"
                                        name="priority"
                                        value={formData.priority}
                                        onChange={handleChange}
                                    >

                                        <option value="LOW">LOW</option>
                                        <option value="MEDIUM">MEDIUM</option>
                                        <option value="HIGH">HIGH</option>
                                        <option value="URGENT">URGENT</option>

                                    </select>

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label>Status</label>

                                    <select
                                        className="form-select"
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                    >

                                        <option value="PENDING">PENDING</option>
                                        <option value="ASSIGNED">ASSIGNED</option>
                                        <option value="IN_PROGRESS">IN_PROGRESS</option>
                                        <option value="COMPLETED">COMPLETED</option>
                                        <option value="CANCELLED">CANCELLED</option>

                                    </select>

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label>Scheduled Date</label>

                                    <input
                                        type="datetime-local"
                                        className="form-control"
                                        name="scheduledDate"
                                        value={formData.scheduledDate}
                                        onChange={handleChange}
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label>Completed Date</label>

                                    <input
                                        type="datetime-local"
                                        className="form-control"
                                        name="completedDate"
                                        value={formData.completedDate}
                                        onChange={handleChange}
                                    />

                                </div>

                            </div>

                        </div>
                                                <div className="modal-footer">

                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={onClose}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="btn btn-primary"
                            >
                                Save
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </div>

    );

}

export default WorkOrderModal;