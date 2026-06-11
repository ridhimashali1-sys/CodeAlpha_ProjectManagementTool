import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  useEffect(() => {
    document.body.style.background = darkMode
      ? "#0f172a"
      : "#f5f7fb";

    document.body.style.color = darkMode
      ? "white"
      : "black";

    localStorage.setItem(
      "darkMode",
      darkMode
    );
  }, [darkMode]);

  const logout = () => {
    localStorage.removeItem("isLoggedIn");

    navigate("/");
  };

  return (
    <div
      style={{
        background: darkMode
          ? "#020617"
          : "#1e293b",

        padding: "15px 30px",

        display: "flex",

        justifyContent:
          "space-between",

        alignItems: "center",
      }}
    >
      <h2
        style={{
          color: "white",
          margin: 0,
        }}
      >
        Project Manager
      </h2>

      <div>
        <Link
          to="/dashboard"
          style={link}
        >
          Dashboard
        </Link>

        <Link
          to="/projects"
          style={link}
        >
          Projects
        </Link>

        <Link
          to="/create-project"
          style={link}
        >
          Create
        </Link>

        <Link
          to="/projectboard"
          style={link}
        >
          Board
        </Link>

        <Link
          to="/activity"
          style={link}
        >
          Activity
        </Link>

        <Link
          to="/settings"
          style={link}
        >
          Settings
        </Link>

        <Link
          to="/profile"
          style={link}
        >
          Profile
        </Link>

        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
          style={button}
        >
          {darkMode
            ? "☀ Light"
            : "🌙 Dark"}
        </button>

        <button
          onClick={logout}
          style={{
            ...button,
            marginLeft: "10px",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

const link = {
  color: "white",
  textDecoration: "none",
  marginRight: "20px",
  fontSize: "16px",
};

const button = {
  padding: "8px 15px",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

export default Navbar;