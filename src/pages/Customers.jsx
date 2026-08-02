import { useEffect, useState } from "react";
import api from "../services/api";
import CustomerModal from "../components/CustomerModal";

function Customers() {

    const [customers, setCustomers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    useEffect(() => {
        loadCustomers();
    }, []);

    const loadCustomers = async () => {
        try {
            const response = await api.get("/customers");
            setCustomers(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleAdd = () => {
        setSelectedCustomer(null);
        setShowModal(true);
    };

    const handleEdit = (customer) => {
        setSelectedCustomer(customer);
        setShowModal(true);
    };

    const handleSave = async (customer) => {

        try {

            if (selectedCustomer) {

                await api.put(
                    `/customers/${selectedCustomer.customerId}`,
                    customer
                );

            } else {

                await api.post("/customers", customer);

            }

            setShowModal(false);
            loadCustomers();

        } catch (error) {
            console.log(error);
        }

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Delete this customer?"))
            return;

        try {

            await api.delete(`/customers/${id}`);

            loadCustomers();

        } catch (error) {
            console.log(error);
        }

    };

    return (

        <div className="container">

            <div className="d-flex justify-content-between align-items-center mb-4">

                <h2>Customers</h2>

                <button
                    className="btn btn-primary"
                    onClick={handleAdd}
                >
                    Add Customer
                </button>

            </div>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {customers.map((customer) => (

                        <tr key={customer.customerId}>

                            <td>{customer.customerId}</td>
                            <td>{customer.fullName}</td>
                            <td>{customer.email}</td>
                            <td>{customer.phone}</td>
                            <td>{customer.address}</td>

                            <td>

                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => handleEdit(customer)}
                                >
                                    Edit
                                </button>

                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDelete(customer.customerId)}
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

            <CustomerModal
                show={showModal}
                onClose={() => setShowModal(false)}
                onSave={handleSave}
                customer={selectedCustomer}
            />

        </div>

    );
}

export default Customers;