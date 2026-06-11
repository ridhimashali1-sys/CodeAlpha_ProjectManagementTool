import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h1
        style={{
          fontSize: "80px",
          margin: 0,
        }}
      >
        404
      </h1>

      <h2>Page Not Found</h2>

      <Link
        to="/dashboard"
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#1e293b",
          color: "white",
          textDecoration: "none",
          borderRadius: "8px",
        }}
      >
        Back to Dashboard
      </Link>
    </div>
  );
}

export default NotFound;