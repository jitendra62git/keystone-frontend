import { useState, useEffect } from "react";

function CustomerModal({ show, onClose, onSave, customer }) {

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: ""
    });

    useEffect(() => {

        if (customer) {

            setForm(customer);

        } else {

            setForm({
                fullName: "",
                email: "",
                phone: "",
                address: "",
                city: "",
                state: "",
                pincode: ""
            });

        }

    }, [customer]);

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        onSave(form);

    };

    if (!show) return null;

    return (

        <div className="modal d-block">

            <div className="modal-dialog">

                <div className="modal-content">

                    <div className="modal-header">

                        <h5>
                            {customer ? "Edit Customer" : "Add Customer"}
                        </h5>

                        <button
                            className="btn-close"
                            onClick={onClose}
                        />

                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="modal-body">

                            <input
                                className="form-control mb-2"
                                placeholder="Full Name"
                                name="fullName"
                                value={form.fullName}
                                onChange={handleChange}
                                required
                            />

                            <input
                                className="form-control mb-2"
                                placeholder="Email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                            />

                            <input
                                className="form-control mb-2"
                                placeholder="Phone"
                                name="phone"
                                value={form.phone}
                                onChange={handleChange}
                                required
                            />

                            <input
                                className="form-control mb-2"
                                placeholder="Address"
                                name="address"
                                value={form.address}
                                onChange={handleChange}
                            />

                            <input
                                className="form-control mb-2"
                                placeholder="City"
                                name="city"
                                value={form.city}
                                onChange={handleChange}
                            />

                            <input
                                className="form-control mb-2"
                                placeholder="State"
                                name="state"
                                value={form.state}
                                onChange={handleChange}
                            />

                            <input
                                className="form-control"
                                placeholder="Pincode"
                                name="pincode"
                                value={form.pincode}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="modal-footer">

                            <button
                                className="btn btn-secondary"
                                type="button"
                                onClick={onClose}
                            >
                                Cancel
                            </button>

                            <button
                                className="btn btn-success"
                                type="submit"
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

export default CustomerModal;