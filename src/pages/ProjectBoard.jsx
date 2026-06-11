import { useState, useEffect } from "react";

function ProjectBoard() {
  const [taskInput, setTaskInput] = useState("");

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks
      ? JSON.parse(savedTasks)
      : [
          {
            id: 1,
            title: "Design Login Page",
            status: "todo",
          },
          {
            id: 2,
            title: "Build Dashboard",
            status: "progress",
          },
          {
            id: 3,
            title: "Setup React Project",
            status: "completed",
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!taskInput.trim()) return;

    const newTask = {
      id: Date.now(),
      title: taskInput,
      status: "todo",
    };

    setTasks([...tasks, newTask]);
    setTaskInput("");
  };

  const moveTask = (id, status) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Project Management Board</h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter New Task"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
          }}
        />

        <button
          onClick={addTask}
          style={{
            padding: "10px",
            marginLeft: "10px",
          }}
        >
          Add Task
        </button>
      </div>

      <div
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "flex-start",
        }}
      >
        {/* TODO */}
        <div style={columnStyle}>
          <h2>Todo</h2>

          {tasks
            .filter((task) => task.status === "todo")
            .map((task) => (
              <div key={task.id} style={taskStyle}>
                <p>{task.title}</p>

                <button
                  onClick={() =>
                    moveTask(task.id, "progress")
                  }
                >
                  Move →
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  style={{ marginLeft: "10px" }}
                >
                  Delete
                </button>
              </div>
            ))}
        </div>

        {/* IN PROGRESS */}
        <div style={columnStyle}>
          <h2>In Progress</h2>

          {tasks
            .filter((task) => task.status === "progress")
            .map((task) => (
              <div key={task.id} style={taskStyle}>
                <p>{task.title}</p>

                <button
                  onClick={() =>
                    moveTask(task.id, "completed")
                  }
                >
                  Complete
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  style={{ marginLeft: "10px" }}
                >
                  Delete
                </button>
              </div>
            ))}
        </div>

        {/* COMPLETED */}
        <div style={columnStyle}>
          <h2>Completed</h2>

          {tasks
            .filter(
              (task) => task.status === "completed"
            )
            .map((task) => (
              <div key={task.id} style={taskStyle}>
                <p>{task.title}</p>

                <button
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

const columnStyle = {
  flex: 1,
  background: "#f4f4f4",
  padding: "15px",
  borderRadius: "10px",
  minHeight: "400px",
};

const taskStyle = {
  background: "#fff",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "8px",
  boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
};

export default ProjectBoard;