import { useState, useEffect } from "react";

function TechnicianModal({ show, onClose, onSave, technician }) {

    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        email: "",
        specialization: "",
        experienceYears: "",
        status: true
    });

    useEffect(() => {

        if (technician) {
            setFormData(technician);
        } else {
            setFormData({
                fullName: "",
                phone: "",
                email: "",
                specialization: "",
                experienceYears: "",
                status: true
            });
        }

    }, [technician]);

    if (!show) return null;

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value
        });

    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (

        <div
            className="modal d-block"
            style={{ background: "rgba(0,0,0,0.5)" }}
        >

            <div className="modal-dialog">

                <div className="modal-content">

                    <div className="modal-header">

                        <h5 className="modal-title">

                            {technician ? "Edit Technician" : "Add Technician"}

                        </h5>

                        <button
                            className="btn-close"
                            onClick={onClose}
                        ></button>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="modal-body">

                            <input
                                className="form-control mb-2"
                                name="fullName"
                                placeholder="Full Name"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />

                            <input
                                className="form-control mb-2"
                                name="phone"
                                placeholder="Phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />

                            <input
                                className="form-control mb-2"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <input
                                className="form-control mb-2"
                                name="specialization"
                                placeholder="Specialization"
                                value={formData.specialization}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="number"
                                className="form-control mb-2"
                                name="experienceYears"
                                placeholder="Experience"
                                value={formData.experienceYears}
                                onChange={handleChange}
                                required
                            />

                            <div className="form-check">

                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    name="status"
                                    checked={formData.status}
                                    onChange={handleChange}
                                />

                                <label className="form-check-label">
                                    Active
                                </label>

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

export default TechnicianModal;