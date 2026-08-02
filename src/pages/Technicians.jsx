import { useEffect, useState } from "react";
import api from "../services/api";
import TechnicianModal from "../components/TechnicianModal";

function Technicians() {

    const [technicians, setTechnicians] = useState([]);

    const [showModal, setShowModal] = useState(false);

    const [selectedTechnician, setSelectedTechnician] = useState(null);

    useEffect(() => {
        loadTechnicians();
    }, []);

    const loadTechnicians = async () => {

        const response = await api.get("/technicians");

        setTechnicians(response.data);

    };

    const handleAdd = () => {

        setSelectedTechnician(null);

        setShowModal(true);

    };

    const handleEdit = (technician) => {

        setSelectedTechnician(technician);

        setShowModal(true);

    };

    const handleSave = async (technician) => {

        if (selectedTechnician) {

            await api.put(
                `/technicians/${selectedTechnician.technicianId}`,
                technician
            );

        } else {

            await api.post("/technicians", technician);

        }

        setShowModal(false);

        loadTechnicians();

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete Technician?")) return;

        await api.delete(`/technicians/${id}`);

        loadTechnicians();

    };

    return (

        <div className="container">

            <div className="d-flex justify-content-between mb-4">

                <h2>Technicians</h2>

                <button
                    className="btn btn-primary"
                    onClick={handleAdd}
                >
                    Add Technician
                </button>

            </div>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Specialization</th>
                        <th>Experience</th>
                        <th>Status</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {technicians.map((t) => (

                        <tr key={t.technicianId}>

                            <td>{t.technicianId}</td>

                            <td>{t.fullName}</td>

                            <td>{t.phone}</td>

                            <td>{t.email}</td>

                            <td>{t.specialization}</td>

                            <td>{t.experienceYears} Years</td>

                            <td>

                                {t.status ? "Active" : "Inactive"}

                            </td>

                            <td>

                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => handleEdit(t)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDelete(t.technicianId)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            <TechnicianModal
                show={showModal}
                onClose={() => setShowModal(false)}
                onSave={handleSave}
                technician={selectedTechnician}
            />

        </div>

    );

}

export default Technicians;