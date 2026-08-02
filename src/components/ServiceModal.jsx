import { useEffect, useState } from "react";

function ServiceModal({ show, onClose, onSave, service }) {

    const [formData, setFormData] = useState({
        serviceName: "",
        category: "",
        description: "",
        basePrice: "",
        active: true,
    });

    useEffect(() => {

        if (service) {
            setFormData(service);
        } else {
            setFormData({
                serviceName: "",
                category: "",
                description: "",
                basePrice: "",
                active: true,
            });
        }

    }, [service]);

    const handleChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });

    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    if (!show) return null;

    return (

        <div
            className="modal fade show"
            style={{ display: "block", background: "rgba(0,0,0,.5)" }}
        >

            <div className="modal-dialog">

                <div className="modal-content">

                    <div className="modal-header">

                        <h5 className="modal-title">
                            {service ? "Edit Service" : "Add Service"}
                        </h5>

                        <button
                            className="btn-close"
                            onClick={onClose}
                        ></button>

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="modal-body">

                            <div className="mb-3">

                                <label>Service Name</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="serviceName"
                                    value={formData.serviceName}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label>Category</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label>Description</label>

                                <textarea
                                    className="form-control"
                                    rows="3"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                ></textarea>

                            </div>

                            <div className="mb-3">

                                <label>Base Price</label>

                                <input
                                    type="number"
                                    className="form-control"
                                    name="basePrice"
                                    value={formData.basePrice}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="form-check">

                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    id="active"
                                    name="active"
                                    checked={formData.active}
                                    onChange={handleChange}
                                />

                                <label
                                    className="form-check-label"
                                    htmlFor="active"
                                >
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

export default ServiceModal;