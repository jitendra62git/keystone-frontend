import { useEffect, useState } from "react";
import api from "../services/api";
import CustomerModal from "../components/CustomerModal";

import {
  FaPlus,
  FaSearch,
  FaSyncAlt,
  FaEye,
  FaEdit,
  FaTrash,
  FaUsers,
} from "react-icons/fa";

function Customers() {

  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [viewCustomer, setViewCustomer] = useState(null);

  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCustomers();
  }, []);

  useEffect(() => {

    const data = customers.filter((item) => {

      return (

        item.fullName
          ?.toLowerCase()
          .includes(search.toLowerCase())

        ||

        item.email
          ?.toLowerCase()
          .includes(search.toLowerCase())

        ||

        item.phone
          ?.toLowerCase()
          .includes(search.toLowerCase())

      );

    });

    setFilteredCustomers(data);

  }, [search, customers]);

  const loadCustomers = async () => {

    try {

      const response = await api.get("/customers");

      setCustomers(response.data);

      setFilteredCustomers(response.data);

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

  const handleView = (customer) => {

    setViewCustomer(customer);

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

  return ( <div className="container-fluid mt-4">

  <div className="d-flex justify-content-between align-items-center mb-4">

    <div>

      <h2 className="fw-bold mb-1">
        Customers
      </h2>

      <p className="text-muted">
        Total Customers : <strong>{customers.length}</strong>
      </p>

    </div>

    <button
      className="btn btn-primary"
      onClick={handleAdd}
    >
      <FaPlus className="me-2" />
      Add Customer
    </button>

  </div>

  <div className="row mb-4">

    <div className="col-lg-3">

      <div
        className="card border-0 shadow-lg"
        style={{ borderRadius: "18px" }}
      >

        <div className="card-body d-flex justify-content-between align-items-center">

          <div>

            <h6 className="text-muted">
              Total Customers
            </h6>

            <h2 className="fw-bold">
              {customers.length}
            </h2>

          </div>

          <div
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "50%",
              background: "#0d6efd",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#fff",
            }}
          >

            <FaUsers size={30} />

          </div>

        </div>

      </div>

    </div>

    <div className="col-lg-9">

      <div className="card border-0 shadow-lg">

        <div className="card-body">

          <div className="input-group">

            <span className="input-group-text">
              <FaSearch />
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Search Customer..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="btn btn-success"
              onClick={loadCustomers}
            >
              <FaSyncAlt />
            </button>

          </div>

        </div>

      </div>

    </div>

  </div>

  <div className="card shadow-lg border-0">

    <div className="card-body">

      <div className="table-responsive">

        <table className="table table-hover align-middle">

          <thead className="table-dark">

            <tr>

              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th width="180">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredCustomers.length > 0 ? (

              filteredCustomers.map((customer) => (

                <tr key={customer.customerId}>

                  <td>{customer.customerId}</td>

                  <td className="fw-semibold">
                    {customer.fullName}
                  </td>

                  <td>{customer.email}</td>

                  <td>{customer.phone}</td>

                  <td>{customer.address}</td>

                  <td>

                    <button
                      className="btn btn-info btn-sm me-2"
                      onClick={() => handleView(customer)}
                    >
                      <FaEye />
                    </button>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(customer)}
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(customer.customerId)
                      }
                    >
                      <FaTrash />
                    </button>

                  </td>

                </tr>

              ))

            ) : (              <tr>

                <td
                  colSpan="6"
                  className="text-center py-4"
                >
                  No Customers Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  </div>

  <CustomerModal
    show={showModal}
    onClose={() => setShowModal(false)}
    onSave={handleSave}
    customer={selectedCustomer}
  />

  {viewCustomer && (

    <div
      className="modal d-block"
      style={{
        background: "rgba(0,0,0,.5)"
      }}
    >

      <div className="modal-dialog">

        <div className="modal-content">

          <div className="modal-header">

            <h5 className="fw-bold">
              Customer Details
            </h5>

            <button
              className="btn-close"
              onClick={() => setViewCustomer(null)}
            ></button>

          </div>

          <div className="modal-body">

            <div className="mb-3">
              <strong>ID</strong><br />
              {viewCustomer.customerId}
            </div>

            <div className="mb-3">
              <strong>Name</strong><br />
              {viewCustomer.fullName}
            </div>

            <div className="mb-3">
              <strong>Email</strong><br />
              {viewCustomer.email}
            </div>

            <div className="mb-3">
              <strong>Phone</strong><br />
              {viewCustomer.phone}
            </div>

            <div className="mb-3">
              <strong>Address</strong><br />
              {viewCustomer.address}
            </div>

          </div>

          <div className="modal-footer">

            <button
              className="btn btn-secondary"
              onClick={() => setViewCustomer(null)}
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
export default Customers;