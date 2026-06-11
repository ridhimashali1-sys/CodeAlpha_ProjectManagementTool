import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard() {
  const navigate = useNavigate();

  const projects =
    JSON.parse(localStorage.getItem("projects")) || [];

  const tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

  const completed =
    tasks.filter(
      (task) => task.status === "completed"
    ).length;

  const pending =
    tasks.filter(
      (task) => task.status !== "completed"
    ).length;

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "30px",
        }}
      >
        <h1>Project Dashboard</h1>

        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          <div style={card}>
            <h3>Total Projects</h3>
            <h1>{projects.length}</h1>
          </div>

          <div style={card}>
            <h3>Total Tasks</h3>
            <h1>{tasks.length}</h1>
          </div>

          <div style={card}>
            <h3>Completed</h3>
            <h1>{completed}</h1>
          </div>

          <div style={card}>
            <h3>Pending</h3>
            <h1>{pending}</h1>
          </div>
        </div>

        <div
          style={{
            marginTop: "30px",
          }}
        >
          <button
            onClick={() =>
              navigate("/create-project")
            }
            style={btn}
          >
            Create Project
          </button>

          <button
            onClick={() =>
              navigate("/projectboard")
            }
            style={{
              ...btn,
              marginLeft: "10px",
            }}
          >
            Open Project Board
          </button>
        </div>
      </div>
    </>
  );
}

const card = {
  background: "#fff",
  padding: "20px",
  width: "220px",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const btn = {
  padding: "10px 18px",
  cursor: "pointer",
};

export default Dashboard;