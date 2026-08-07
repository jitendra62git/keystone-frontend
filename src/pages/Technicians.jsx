import { useEffect, useState } from "react";
import api from "../services/api";
import TechnicianModal from "../components/TechnicianModal";

import {
  FaPlus,
  FaSearch,
  FaSyncAlt,
  FaEye,
  FaEdit,
  FaTrash,
  FaUserCog,
} from "react-icons/fa";

function Technicians() {

  const [technicians, setTechnicians] = useState([]);
  const [filteredTechnicians, setFilteredTechnicians] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [selectedTechnician, setSelectedTechnician] = useState(null);

  const [viewTechnician, setViewTechnician] = useState(null);

  const [search, setSearch] = useState("");

  useEffect(() => {
    loadTechnicians();
  }, []);

  useEffect(() => {

    const data = technicians.filter((item) => {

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

        ||

        item.specialization
          ?.toLowerCase()
          .includes(search.toLowerCase())

      );

    });

    setFilteredTechnicians(data);

  }, [search, technicians]);

  const loadTechnicians = async () => {

    try {

      const response =
        await api.get("/technicians");

      setTechnicians(response.data);

      setFilteredTechnicians(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleAdd = () => {

    setSelectedTechnician(null);

    setShowModal(true);

  };

  const handleEdit = (technician) => {

    setSelectedTechnician(technician);

    setShowModal(true);

  };

  const handleView = (technician) => {

    setViewTechnician(technician);

  };

  const handleSave = async (technician) => {

    try {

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

    } catch (error) {

      console.log(error);

    }

  };

  const handleDelete = async (id) => {

    if (!window.confirm("Delete Technician?"))
      return;

    try {

      await api.delete(`/technicians/${id}`);

      loadTechnicians();

    } catch (error) {

      console.log(error);

    }

  };

  return (<div className="container-fluid mt-4">

  <div className="d-flex justify-content-between align-items-center mb-4">

    <div>

      <h2 className="fw-bold">
        Technicians
      </h2>

      <p className="text-muted mb-0">
        Total Technicians :
        <strong> {technicians.length}</strong>
      </p>

    </div>

    <button
      className="btn btn-primary"
      onClick={handleAdd}
    >
      <FaPlus className="me-2" />
      Add Technician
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
              Total Technicians
            </h6>

            <h2 className="fw-bold">
              {technicians.length}
            </h2>

          </div>

          <div
            style={{
              width: "70px",
              height: "70px",
              borderRadius: "50%",
              background: "#198754",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#fff",
            }}
          >
            <FaUserCog size={30} />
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
              placeholder="Search Technician..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button
              className="btn btn-success"
              onClick={loadTechnicians}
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
              <th>Phone</th>
              <th>Email</th>
              <th>Specialization</th>
              <th>Experience</th>
              <th>Status</th>
              <th width="180">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredTechnicians.length > 0 ? (

              filteredTechnicians.map((t) => (

                <tr key={t.technicianId}>

                  <td>{t.technicianId}</td>

                  <td className="fw-semibold">
                    {t.fullName}
                  </td>

                  <td>{t.phone}</td>

                  <td>{t.email}</td>

                  <td>{t.specialization}</td>

                  <td>{t.experienceYears} Years</td>

                  <td>

                    {t.status ? (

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
                      onClick={() => handleView(t)}
                    >
                      <FaEye />
                    </button>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => handleEdit(t)}
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        handleDelete(t.technicianId)
                      }
                    >
                      <FaTrash />
                    </button>

                  </td>

                </tr>

              ))

            ) : (              <tr>

                <td
                  colSpan="8"
                  className="text-center py-4"
                >
                  No Technicians Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  </div>

  <TechnicianModal
    show={showModal}
    onClose={() => setShowModal(false)}
    onSave={handleSave}
    technician={selectedTechnician}
  />

  {viewTechnician && (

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
              Technician Details
            </h5>

            <button
              className="btn-close"
              onClick={() => setViewTechnician(null)}
            ></button>

          </div>

          <div className="modal-body">

            <div className="row">

              <div className="col-md-6 mb-3">
                <strong>ID</strong><br />
                {viewTechnician.technicianId}
              </div>

              <div className="col-md-6 mb-3">
                <strong>Name</strong><br />
                {viewTechnician.fullName}
              </div>

              <div className="col-md-6 mb-3">
                <strong>Email</strong><br />
                {viewTechnician.email}
              </div>

              <div className="col-md-6 mb-3">
                <strong>Phone</strong><br />
                {viewTechnician.phone}
              </div>

              <div className="col-md-6 mb-3">
                <strong>Specialization</strong><br />
                {viewTechnician.specialization}
              </div>

              <div className="col-md-6 mb-3">
                <strong>Experience</strong><br />
                {viewTechnician.experienceYears} Years
              </div>

              <div className="col-md-6 mb-3">
                <strong>Status</strong><br />

                {viewTechnician.status ? (

                  <span className="badge bg-success">
                    Active
                  </span>

                ) : (

                  <span className="badge bg-danger">
                    Inactive
                  </span>

                )}

              </div>

            </div>

          </div>

          <div className="modal-footer">

            <button
              className="btn btn-secondary"
              onClick={() => setViewTechnician(null)}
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

export default Technicians;