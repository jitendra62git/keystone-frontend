import { useEffect, useState } from "react";
import api from "../services/api";

import {
  FaUsers,
  FaUserCog,
  FaTools,
  FaClipboardList,
  FaSearch,
  FaEye,
  FaFilePdf,
  FaFileExcel,
} from "react-icons/fa";


function Reports() {


  const [summary, setSummary] = useState({

    totalCustomers: 0,
    totalTechnicians: 0,
    totalServices: 0,
    totalWorkOrders: 0,
    pendingWorkOrders: 0,
    completedWorkOrders: 0,

  });


  const [customers, setCustomers] = useState([]);

  const [technicians, setTechnicians] = useState([]);

  const [services, setServices] = useState([]);

  const [workOrders, setWorkOrders] = useState([]);


  const [activeReport, setActiveReport] = useState("workorders");


  const [search, setSearch] = useState("");


  const [selectedData, setSelectedData] = useState(null);


  useEffect(() => {

    loadSummary();

    loadReports();

  }, []);



  const loadSummary = async () => {

    try {

      const response =
        await api.get("/reports/summary");


      setSummary(response.data);


    } catch(error) {

      console.log(error);

    }

  };



  const loadReports = async () => {

    try {


      const customerResponse =
        await api.get("/reports/customers");


      const technicianResponse =
        await api.get("/reports/technicians");


      const serviceResponse =
        await api.get("/reports/services");


      const workOrderResponse =
        await api.get("/reports/workorders");



      setCustomers(customerResponse.data);

      setTechnicians(technicianResponse.data);

      setServices(serviceResponse.data);

      setWorkOrders(workOrderResponse.data);



    } catch(error) {


      console.log(error);


    }


  };



  const getActiveData = () => {


    switch(activeReport) {


      case "customers":

        return customers;



      case "technicians":

        return technicians;



      case "services":

        return services;



      default:

        return workOrders;


    }


  };



  const filteredData = getActiveData().filter((item)=>{


    return JSON.stringify(item)
      .toLowerCase()
      .includes(search.toLowerCase());


  });



  return (<div className="container-fluid mt-4">


  <div className="d-flex justify-content-between align-items-center mb-4">


    <div>

      <h2 className="fw-bold">
        Reports & Analytics
      </h2>

      <p className="text-muted">
        Monitor your business performance
      </p>

    </div>


    <div className="d-flex gap-2">


      <button
        className="btn btn-danger"
      >
        <FaFilePdf className="me-2" />
        Export PDF
      </button>


      <button
        className="btn btn-success"
      >
        <FaFileExcel className="me-2" />
        Export Excel
      </button>


    </div>


  </div>



  {/* Summary Cards */}


  <div className="row g-4 mb-5">


    <ReportCard

      title="Customers"

      value={summary.totalCustomers}

      color="#0d6efd"

      icon={<FaUsers size={30}/>}

    />



    <ReportCard

      title="Technicians"

      value={summary.totalTechnicians}

      color="#198754"

      icon={<FaUserCog size={30}/>}

    />



    <ReportCard

      title="Services"

      value={summary.totalServices}

      color="#fd7e14"

      icon={<FaTools size={30}/>}

    />



    <ReportCard

      title="Work Orders"

      value={summary.totalWorkOrders}

      color="#6f42c1"

      icon={<FaClipboardList size={30}/>}

    />


  </div>




  {/* Report Selection */}



  <div className="card border-0 shadow-lg mb-4">


    <div className="card-body">


      <div className="d-flex flex-wrap gap-2">



        <button

          className={
            activeReport === "customers"
            ? "btn btn-primary"
            : "btn btn-outline-primary"
          }

          onClick={() =>
            setActiveReport("customers")
          }

        >

          Customers Report

        </button>




        <button

          className={
            activeReport === "technicians"
            ? "btn btn-success"
            : "btn btn-outline-success"
          }

          onClick={() =>
            setActiveReport("technicians")
          }

        >

          Technicians Report

        </button>




        <button

          className={
            activeReport === "services"
            ? "btn btn-warning"
            : "btn btn-outline-warning"
          }

          onClick={() =>
            setActiveReport("services")
          }

        >

          Services Report

        </button>




        <button

          className={
            activeReport === "workorders"
            ? "btn btn-dark"
            : "btn btn-outline-dark"
          }

          onClick={() =>
            setActiveReport("workorders")
          }

        >

          Work Orders Report

        </button>



      </div>



    </div>


  </div>




  {/* Search */}



  <div className="card border-0 shadow-lg mb-4">


    <div className="card-body">


      <div className="input-group">


        <span className="input-group-text">

          <FaSearch />

        </span>



        <input

          type="text"

          className="form-control"

          placeholder="Search report data..."

          value={search}

          onChange={(e)=>
            setSearch(e.target.value)
          }

        />


      </div>


    </div>


  </div>  {/* Report Table */}


  <div className="card border-0 shadow-lg">


    <div className="card-body">


      <h5 className="fw-bold mb-4">

        {activeReport.toUpperCase()} REPORT

      </h5>



      <div className="table-responsive">


        <table className="table table-bordered table-hover">


          <thead className="table-dark">


            <tr>


              {activeReport === "customers" && (

                <>

                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Action</th>

                </>

              )}



              {activeReport === "technicians" && (

                <>

                  <th>ID</th>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Specialization</th>
                  <th>Status</th>
                  <th>Action</th>

                </>

              )}



              {activeReport === "services" && (

                <>

                  <th>ID</th>
                  <th>Service Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Action</th>

                </>

              )}



              {activeReport === "workorders" && (

                <>

                  <th>ID</th>
                  <th>Title</th>
                  <th>Customer</th>
                  <th>Technician</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Action</th>

                </>

              )}


            </tr>


          </thead>




          <tbody>


          {
            filteredData.length > 0 ?

            filteredData.map((item,index)=>(


              <tr key={index}>


                {activeReport === "customers" && (

                  <>

                  <td>
                    {item.customerId}
                  </td>

                  <td>
                    {item.fullName}
                  </td>

                  <td>
                    {item.email}
                  </td>

                  <td>
                    {item.phone}
                  </td>

                  <td>

                    <button

                      className="btn btn-primary btn-sm"

                      onClick={() =>
                        setSelectedData(item)
                      }

                    >

                      <FaEye />

                    </button>

                  </td>

                  </>

                )}





                {activeReport === "technicians" && (

                  <>

                  <td>
                    {item.technicianId}
                  </td>


                  <td>
                    {item.fullName}
                  </td>


                  <td>
                    {item.phone}
                  </td>


                  <td>
                    {item.specialization}
                  </td>


                  <td>

                    {item.status
                    ?
                    "Active"
                    :
                    "Inactive"
                    }

                  </td>


                  <td>

                    <button

                      className="btn btn-primary btn-sm"

                      onClick={() =>
                        setSelectedData(item)
                      }

                    >

                      <FaEye />

                    </button>


                  </td>

                  </>

                )}





                {activeReport === "services" && (

                  <>

                  <td>
                    {item.serviceId}
                  </td>


                  <td>
                    {item.serviceName}
                  </td>


                  <td>
                    {item.category}
                  </td>


                  <td>
                    ₹ {item.basePrice}
                  </td>


                  <td>

                    {item.active
                    ?
                    "Active"
                    :
                    "Inactive"
                    }

                  </td>


                  <td>

                    <button

                      className="btn btn-primary btn-sm"

                      onClick={() =>
                        setSelectedData(item)
                      }

                    >

                      <FaEye />

                    </button>


                  </td>

                  </>

                )}





                {activeReport === "workorders" && (

                  <>

                  <td>
                    {item.workOrderId}
                  </td>


                  <td>
                    {item.title}
                  </td>


                  <td>
                    {item.customer?.fullName}
                  </td>


                  <td>
                    {item.technician?.fullName}
                  </td>


                  <td>

                    <span className="badge bg-primary">

                      {item.status}

                    </span>

                  </td>


                  <td>

                    <span className="badge bg-warning text-dark">

                      {item.priority}

                    </span>

                  </td>


                  <td>

                    <button

                      className="btn btn-primary btn-sm"

                      onClick={() =>
                        setSelectedData(item)
                      }

                    >

                      <FaEye />

                    </button>


                  </td>


                  </>

                )}


              </tr>


            ))

            :

            (

              <tr>

                <td
                  colSpan="7"
                  className="text-center"
                >

                  No Data Found

                </td>

              </tr>

            )


          }


          </tbody>


        </table>


      </div>


    </div>


  </div>  {/* Details Modal */}

  {selectedData && (

    <div
      className="modal d-block"
      style={{
        background: "rgba(0,0,0,.5)"
      }}
    >

      <div className="modal-dialog">

        <div className="modal-content">


          <div className="modal-header">

            <h5 className="modal-title">
              Report Details
            </h5>


            <button

              className="btn-close"

              onClick={() =>
                setSelectedData(null)
              }

            ></button>


          </div>



          <div className="modal-body">


            {
              Object.keys(selectedData).map((key)=>(
                
                <p key={key}>

                  <strong>
                    {key} :
                  </strong>

                  {" "}

                  {
                    typeof selectedData[key] === "object"
                    ?
                    JSON.stringify(selectedData[key])
                    :
                    selectedData[key]?.toString()
                  }

                </p>

              ))
            }


          </div>



          <div className="modal-footer">


            <button

              className="btn btn-secondary"

              onClick={() =>
                setSelectedData(null)
              }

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





function ReportCard({

  title,
  value,
  color,
  icon

}) {


  return (

    <div className="col-lg-3 col-md-6">


      <div

        className="card border-0 shadow-lg"

        style={{
          borderRadius:"18px"
        }}

      >


        <div className="card-body d-flex justify-content-between align-items-center">


          <div>

            <h6 className="text-muted">

              {title}

            </h6>


            <h2 className="fw-bold">

              {value}

            </h2>


          </div>



          <div

            style={{

              width:"65px",

              height:"65px",

              borderRadius:"50%",

              background:color,

              display:"flex",

              alignItems:"center",

              justifyContent:"center",

              color:"#fff"

            }}

          >

            {icon}

          </div>


        </div>


      </div>


    </div>

  );

}
export default Reports;