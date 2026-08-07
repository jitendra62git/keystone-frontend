import { useEffect, useState } from "react";
import api from "../services/api";
import ServiceModal from "../components/ServiceModal";

import {
  FaPlus,
  FaSearch,
  FaSyncAlt,
  FaEye,
  FaEdit,
  FaTrash,
  FaTools,
} from "react-icons/fa";

function Services() {

  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const [viewService, setViewService] = useState(null);

  const [search, setSearch] = useState("");

  useEffect(() => {
    loadServices();
  }, []);

  useEffect(() => {

    const data = services.filter((item) => {

      return (

        item.serviceName
          ?.toLowerCase()
          .includes(search.toLowerCase())

        ||

        item.category
          ?.toLowerCase()
          .includes(search.toLowerCase())

      );

    });

    setFilteredServices(data);

  }, [search, services]);

  const loadServices = async () => {

    try {

      const response =
        await api.get("/services");

      setServices(response.data);

      setFilteredServices(response.data);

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

  const handleView = (service) => {

    setViewService(service);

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

    if (!window.confirm("Delete this Service?"))
      return;

    try {

      await api.delete(`/services/${id}`);

      loadServices();

    } catch (error) {

      console.log(error);

    }

  };

  return (<div className="container-fluid mt-4">

  <div className="d-flex justify-content-between align-items-center mb-4">

    <div>

      <h2 className="fw-bold">
        Services
      </h2>

      <p className="text-muted mb-0">
        Total Services :
        <strong> {services.length}</strong>
      </p>

    </div>

    <button
      className="btn btn-primary"
      onClick={handleAdd}
    >
      <FaPlus className="me-2" />
      Add Service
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
              Total Services
            </h6>

            <h2 className="fw-bold">
              {services.length}
            </h2>

          </div>

          <div
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "50%",
              background: "#fd7e14",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#fff",
            }}
          >
            <FaTools size={30} />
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
              placeholder="Search Service..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="btn btn-success"
              onClick={loadServices}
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
              <th>Service Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Status</th>
              <th width="180">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredServices.length > 0 ? (

              filteredServices.map((service) => (

                <tr key={service.serviceId}>

                  <td>{service.serviceId}</td>

                  <td className="fw-semibold">
                    {service.serviceName}
                  </td>

                  <td>{service.category}</td>

                  <td>
                    ₹ {service.basePrice}
                  </td>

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
                      className="btn btn-info btn-sm me-2"
                      onClick={() => handleView(service)}
                    >
                      <FaEye />
                    </button>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(service)}
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(service.serviceId)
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
                  No Services Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  </div>

  <ServiceModal
    show={showModal}
    onClose={() => setShowModal(false)}
    onSave={handleSave}
    service={selectedService}
  />

  {viewService && (

    <div
      className="modal d-block"
      style={{
        background: "rgba(0,0,0,.5)"
      }}
    >

      <div className="modal-dialog modal-lg">

        <div className="modal-content">

          <div className="modal-header">

            <h5 className="fw-bold">
              Service Details
            </h5>

            <button
              className="btn-close"
              onClick={() => setViewService(null)}
            ></button>

          </div>

          <div className="modal-body">

            <div className="row">

              <div className="col-md-6 mb-3">
                <strong>ID</strong><br />
                {viewService.serviceId}
              </div>

              <div className="col-md-6 mb-3">
                <strong>Service Name</strong><br />
                {viewService.serviceName}
              </div>

              <div className="col-md-6 mb-3">
                <strong>Category</strong><br />
                {viewService.category}
              </div>

              <div className="col-md-6 mb-3">
                <strong>Base Price</strong><br />
                ₹ {viewService.basePrice}
              </div>

              <div className="col-md-6 mb-3">
                <strong>Status</strong><br />

                {viewService.active ? (

                  <span className="badge bg-success">
                    Active
                  </span>

                ) : (

                  <span className="badge bg-danger">
                    Inactive
                  </span>

                )}

              </div>

              <div className="col-md-12 mb-3">
                <strong>Description</strong><br />
                {viewService.description || "No Description"}
              </div>

            </div>

          </div>

          <div className="modal-footer">

            <button
              className="btn btn-secondary"
              onClick={() => setViewService(null)}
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

export default Services;