import { FaSearch, FaBell, FaMoon, FaUserCircle } from "react-icons/fa";

function Navbar() {

    const today = new Date().toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    return (

        <nav
            className="navbar navbar-expand-lg bg-white shadow-sm px-4"
            style={{
                height: "70px",
                borderBottom: "1px solid #e5e7eb"
            }}
        >

            {/* Search */}

            <div
                className="d-flex align-items-center"
                style={{
                    width: "350px",
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    padding: "8px 12px"
                }}
            >

                <FaSearch color="gray" />

                <input
                    type="text"
                    placeholder="Search..."
                    className="form-control border-0 shadow-none"
                />

            </div>

            <div className="ms-auto d-flex align-items-center gap-4">

                <FaMoon
                    size={20}
                    style={{ cursor: "pointer" }}
                />

                <FaBell
                    size={20}
                    style={{ cursor: "pointer" }}
                />

                <div className="text-end">

                    <div
                        style={{
                            fontSize: "13px",
                            color: "#666"
                        }}
                    >
                        {today}
                    </div>

                </div>

                <div
                    className="d-flex align-items-center gap-2"
                >

                    <FaUserCircle size={35} />

                    <div>

                        <div
                            style={{
                                fontWeight: "bold"
                            }}
                        >
                            Admin User
                        </div>

                        <small
                            style={{
                                color: "gray"
                            }}
                        >
                            Administrator
                        </small>

                    </div>

                </div>

            </div>

        </nav>

    );

}

export default Navbar;