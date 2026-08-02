import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ children }) {
    return (

        <div
            style={{
                display: "flex",
                minHeight: "100vh",
                background: "#f4f7fb"
            }}
        >

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div
                style={{
                    flex: 1,
                    marginLeft: "240px"
                }}
            >

                {/* Top Navbar */}
                <Navbar />

                {/* Page Content */}
                <div
                    style={{
                        padding: "25px"
                    }}
                >
                    {children}
                </div>

            </div>

        </div>

    );
}

export default Layout;