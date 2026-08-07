import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaSignInAlt,
} from "react-icons/fa";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");



  const handleLogin = async (e) => {

    e.preventDefault();

    setLoading(true);

    setMessage("");

    try {

      const response = await api.post("/auth/login", {

        email,

        password,

      });

      localStorage.setItem(
        "token",
        response.data.token
      );

      if (response.data.user) {

        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

      }

      setMessage("Login Successful");

      setTimeout(() => {

        navigate("/dashboard");

      }, 800);

    } catch (error) {

      setMessage("Invalid Email or Password");

    } finally {

      setLoading(false);

    }

  };



  return (<div
  className="d-flex justify-content-center align-items-center"
  style={{
    minHeight: "100vh",
    background:
      "linear-gradient(135deg,#0d6efd,#6f42c1,#20c997)",
  }}
>

  <div className="container">

    <div className="row justify-content-center">

      <div className="col-lg-5 col-md-7">

        <div
          className="card border-0 shadow-lg"
          style={{
            borderRadius: "20px",
            backdropFilter: "blur(15px)",
          }}
        >

          <div className="card-body p-5">

            <div className="text-center mb-4">

              <div
                className="mx-auto mb-3"
                style={{
                  width: "90px",
                  height: "90px",
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg,#0d6efd,#6f42c1)",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  color: "#fff",
                  fontSize: "35px",
                }}
              >

                <FaSignInAlt />

              </div>

              <h2 className="fw-bold">
                Keystone Login
              </h2>

              <p className="text-muted">
                Sign in to continue
              </p>

            </div>

            <form onSubmit={handleLogin}>

              <div className="mb-3">

                <label className="form-label fw-semibold">
                  Email Address
                </label>

                <div className="input-group">

                  <span className="input-group-text">

                    <FaEnvelope />

                  </span>

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    required
                  />

                </div>

              </div>

              <div className="mb-4">

                <label className="form-label fw-semibold">
                  Password
                </label>

                <div className="input-group">

                  <span className="input-group-text">

                    <FaLock />

                  </span>

                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    className="form-control"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    required
                  />

                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                  >

                    {showPassword ? (
                      <FaEyeSlash />
                    ) : (
                      <FaEye />
                    )}

                  </button>

                </div>

              </div>

              <button
                type="submit"
                className="btn btn-primary w-100 py-2 fw-bold"
                disabled={loading}
              >

                {loading
                  ? "Logging in..."
                  : "Login"}

              </button>

            </form>

            {message && (

              <div
                className={`alert mt-4 ${
                  message ===
                  "Login Successful"
                    ? "alert-success"
                    : "alert-danger"
                }`}
              >

                {message}

              </div>

            )}            <div className="d-flex justify-content-between align-items-center mt-3">

              <div className="form-check">

                <input
                  className="form-check-input"
                  type="checkbox"
                  id="rememberMe"
                />

                <label
                  className="form-check-label"
                  htmlFor="rememberMe"
                >
                  Remember Me
                </label>

              </div>

              <a
                href="#"
                className="text-decoration-none"
              >
                Forgot Password?
              </a>

            </div>

          </div>

          <div className="card-footer bg-white text-center border-0 pb-4">

            <small className="text-muted">

              © 2026 Keystone Service Management System

            </small>

          </div>

        </div>

      </div>

    </div>

  </div>

</div>

);

}

export default Login;