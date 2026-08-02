import { useEffect, useState } from "react";
import api from "../services/api";
import ServiceModal from "../components/ServiceModal";

function Services() {

    const [services, setServices] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedService, setSelectedService] = useState(null);

    useEffect(() => {
        loadServices();
    }, []);

    const loadServices = async () => {
        try {
            const response = await api.get("/services");
            setServices(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleAdd = () => {
        setSelectedService(null);
        setShowModal(true);
    };

    const handleEdit = (service) => {
        setSelectedService(service);
        setShowModal(true);
    };

    const handleSave = async (service) => {

        try {

            if (selectedService) {

                await api.put(
                    `/services/${selectedService.serviceId}`,
                    service
                );

            } else {

                await api.post("/services", service);

            }

            setShowModal(false);
            loadServices();

        } catch (error) {

            console.log(error);

        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this service?")) return;

        try {

            await api.delete(`/services/${id}`);

            loadServices();

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <div className="container mt-4">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>Services</h2>

                <button
                    className="btn btn-primary"
                    onClick={handleAdd}
                >
                    Add Service
                </button>

            </div>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>
                        <th>ID</th>
                        <th>Service Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>

                </thead>

                <tbody>

                    {services.length > 0 ? (

                        services.map((service) => (

                            <tr key={service.serviceId}>

                                <td>{service.serviceId}</td>
                                <td>{service.serviceName}</td>
                                <td>{service.category}</td>
                                <td>₹ {service.basePrice}</td>

                                <td>

                                    {service.active ? (

                                        <span className="badge bg-success">
                                            Active
                                        </span>

                                    ) : (

                                        <span className="badge bg-danger">
                                            Inactive
                                        </span>

                                    )}

                                </td>

                                <td>

                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => handleEdit(service)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDelete(service.serviceId)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    ) : (

                        <tr>

                            <td
                                colSpan="6"
                                className="text-center"
                            >
                                No Services Found
                            </td>

                        </tr>

                    )}

                </tbody>

            </table>

            <ServiceModal
                show={showModal}
                onClose={() => setShowModal(false)}
                onSave={handleSave}
                service={selectedService}
            />

        </div>

    );

}

export default Services;