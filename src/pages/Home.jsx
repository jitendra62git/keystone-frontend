import { Link } from "react-router-dom";
import {
  FaTools,
  FaPhoneAlt,
  FaUserCircle,
} from "react-icons/fa";

function Home() {

  return (

    <div>

      {/* Navbar */}

      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">

        <div className="container">

          <Link
            className="navbar-brand fw-bold fs-3"
            to="/"
          >
            Keystone
          </Link>

          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#navbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="navbar"
          >

            <ul className="navbar-nav ms-auto align-items-center">

              <li className="nav-item">

                <Link
                  className="nav-link"
                  to="/"
                >
                  Home
                </Link>

              </li>

              <li className="nav-item">

                <a
                  href="#services"
                  className="nav-link"
                >
                  Services
                </a>

              </li>

              <li className="nav-item">

                <a
                  href="#about"
                  className="nav-link"
                >
                  About
                </a>

              </li>

              <li className="nav-item">

                <a
                  href="#contact"
                  className="nav-link"
                >
                  Contact
                </a>

              </li>

              <li className="nav-item ms-3">

                <Link to="/admin-login" className="btn btn-light me-2">
                    Login
                  </Link>

              </li>

              <li className="nav-item">

                <Link
                  to="/register"
                  className="btn btn-warning"
                >
                  Register
                </Link>

              </li>

            </ul>

          </div>

        </div>

      </nav>

      {/* Hero Section */}

      <section
        className="py-5"
        style={{
          background:
            "linear-gradient(135deg,#0d6efd,#6f42c1)",
          color: "#fff",
          minHeight: "85vh",
          display: "flex",
          alignItems: "center",
        }}
      >

        <div className="container">

          <div className="row align-items-center">

            <div className="col-lg-6">

              <h1
                className="display-4 fw-bold"
              >
                Professional
                <br />
                Service Management
              </h1>

              <p className="lead mt-4">

                Book trusted technicians for
                Electrical, Plumbing, HVAC,
                Installation and Maintenance
                services.

              </p>

              <div className="mt-4">

                <Link
                  to="/booking"
                  className="btn btn-warning btn-lg me-3"
                >
                  <FaTools className="me-2" />
                  Book Service
                </Link>

                <a
                  href="#services"
                  className="btn btn-outline-light btn-lg"
                >
                  Explore Services
                </a>

              </div>

            </div>

            <div className="col-lg-6 text-center">

              <FaUserCircle
                size={260}
                style={{
                  opacity: ".9",
                }}
              />

              <h3 className="mt-4">

                Trusted by Hundreds
                of Customers

              </h3>

              <p>

                Fast Response • Certified
                Technicians • Affordable Price

              </p>

            </div>

          </div>

        </div>

      </section>      {/* Our Services */}

      <section
        id="services"
        className="py-5 bg-light"
      >

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="fw-bold">

              Our Services

            </h2>

            <p className="text-muted">

              We provide professional maintenance
              services for homes and businesses.

            </p>

          </div>

          <div className="row g-4">

            <ServiceCard
              title="Electrical"
              icon="⚡"
              description="Electrical installation, wiring, repairs and maintenance."
            />

            <ServiceCard
              title="Plumbing"
              icon="🚰"
              description="Leakage repair, pipe fitting and bathroom solutions."
            />

            <ServiceCard
              title="HVAC"
              icon="❄️"
              description="AC installation, servicing and cooling solutions."
            />

            <ServiceCard
              title="Installation"
              icon="🛠"
              description="Professional installation for appliances and equipment."
            />

            <ServiceCard
              title="Maintenance"
              icon="🏠"
              description="Preventive maintenance for homes and offices."
            />

            <ServiceCard
              title="Emergency Support"
              icon="🚑"
              description="24×7 emergency technician support whenever required."
            />

          </div>

        </div>

      </section>



      {/* Why Choose Us */}

      <section
        id="about"
        className="py-5"
      >

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="fw-bold">

              Why Choose Keystone?

            </h2>

          </div>

          <div className="row g-4">

            <FeatureCard
              icon="✅"
              title="Certified Technicians"
              text="Experienced and verified professionals."
            />

            <FeatureCard
              icon="⚡"
              title="Fast Response"
              text="Quick service with minimum waiting time."
            />

            <FeatureCard
              icon="💰"
              title="Affordable Pricing"
              text="Transparent pricing with no hidden charges."
            />

            <FeatureCard
              icon="🕒"
              title="24×7 Support"
              text="Customer support available anytime."
            />

          </div>

        </div>

      </section>      {/* Our Technicians */}

      <section className="py-5 bg-light">

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="fw-bold">
              Meet Our Expert Technicians
            </h2>

            <p className="text-muted">
              Certified professionals ready to serve you.
            </p>

          </div>

          <div className="row g-4">

            <TechnicianCard
              name="John Smith"
              role="Electrical Expert"
              image="https://randomuser.me/api/portraits/men/32.jpg"
            />

            <TechnicianCard
              name="David Johnson"
              role="HVAC Specialist"
              image="https://randomuser.me/api/portraits/men/41.jpg"
            />

            <TechnicianCard
              name="Michael Brown"
              role="Plumbing Expert"
              image="https://randomuser.me/api/portraits/men/56.jpg"
            />

            <TechnicianCard
              name="Alex Wilson"
              role="Maintenance Engineer"
              image="https://randomuser.me/api/portraits/men/68.jpg"
            />

          </div>

        </div>

      </section>



      {/* Statistics */}

      <section
        className="py-5"
        style={{
          background: "#0d6efd",
          color: "#fff",
        }}
      >

        <div className="container">

          <div className="row text-center">

            <div className="col-md-3">

              <h1 className="fw-bold">
                500+
              </h1>

              <p>Happy Customers</p>

            </div>

            <div className="col-md-3">

              <h1 className="fw-bold">
                120+
              </h1>

              <p>Technicians</p>

            </div>

            <div className="col-md-3">

              <h1 className="fw-bold">
                1500+
              </h1>

              <p>Completed Jobs</p>

            </div>

            <div className="col-md-3">

              <h1 className="fw-bold">
                24×7
              </h1>

              <p>Customer Support</p>

            </div>

          </div>

        </div>

      </section>



      {/* Customer Reviews */}

      <section className="py-5">

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="fw-bold">
              What Our Customers Say
            </h2>

          </div>

          <div className="row g-4">

            <ReviewCard
              name="Rahul Sharma"
              review="Excellent service. Technician arrived on time and solved my issue quickly."
            />

            <ReviewCard
              name="Priya Singh"
              review="Very professional staff and affordable pricing. Highly recommended."
            />

            <ReviewCard
              name="Amit Kumar"
              review="Fast response and quality work. Will definitely book again."
            />

          </div>

        </div>

      </section>      {/* Contact Section */}

      <section
        id="contact"
        className="py-5 bg-dark text-white"
      >

        <div className="container">

          <div className="text-center mb-5">

            <h2 className="fw-bold">
              Contact Us
            </h2>

            <p>
              We'd love to hear from you.
            </p>

          </div>

          <div className="row">

            <div className="col-lg-6">

              <h4>Keystone Service Management</h4>

              <p>📍 Pune, Maharashtra, India</p>

              <p>📞 +91 9876543210</p>

              <p>📧 support@keystone.com</p>

            </div>

            <div className="col-lg-6">

              <form>

                <input
                  className="form-control mb-3"
                  placeholder="Your Name"
                />

                <input
                  className="form-control mb-3"
                  placeholder="Email"
                />

                <textarea
                  rows="4"
                  className="form-control mb-3"
                  placeholder="Message"
                ></textarea>

                <button className="btn btn-warning">
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>



      {/* Footer */}

      <footer className="bg-black text-white text-center py-3">

        © 2026 Keystone Service Management System

      </footer>

    </div>

  );

}




function ServiceCard({

  title,
  icon,
  description,

}) {

  return (

    <div className="col-lg-4 col-md-6">

      <div className="card shadow border-0 h-100 text-center">

        <div className="card-body">

          <h1>{icon}</h1>

          <h4>{title}</h4>

          <p>{description}</p>

        </div>

      </div>

    </div>

  );

}




function FeatureCard({

  icon,
  title,
  text,

}) {

  return (

    <div className="col-lg-3 col-md-6">

      <div className="card border-0 shadow h-100 text-center">

        <div className="card-body">

          <h1>{icon}</h1>

          <h5>{title}</h5>

          <p>{text}</p>

        </div>

      </div>

    </div>

  );

}




function TechnicianCard({

  name,
  role,
  image,

}) {

  return (

    <div className="col-lg-3 col-md-6">

      <div className="card border-0 shadow text-center">

        <img
          src={image}
          alt={name}
          className="card-img-top"
          style={{
            height: "260px",
            objectFit: "cover",
          }}
        />

        <div className="card-body">

          <h5>{name}</h5>

          <p className="text-muted">
            {role}
          </p>

        </div>

      </div>

    </div>

  );

}




function ReviewCard({

  name,
  review,

}) {

  return (

    <div className="col-lg-4">

      <div className="card border-0 shadow h-100">

        <div className="card-body">

          <h5>⭐⭐⭐⭐⭐</h5>

          <p>"{review}"</p>

          <hr />

          <strong>{name}</strong>

        </div>

      </div>

    </div>

  );

}




export default Home;