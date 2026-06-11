import { useState, useEffect } from "react";

function CreateProject() {
  const [projectName, setProjectName] = useState("");

  const [projects, setProjects] = useState(() => {
    const savedProjects = localStorage.getItem("projects");
    return savedProjects ? JSON.parse(savedProjects) : [];
  });

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const createProject = () => {
    if (!projectName.trim()) return;

    const newProject = {
      id: Date.now(),
      name: projectName,
    };

    setProjects([...projects, newProject]);
    setProjectName("");
  };

  const deleteProject = (id) => {
    setProjects(projects.filter((project) => project.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create Project</h1>

      <input
        type="text"
        placeholder="Project Name"
        value={projectName}
        onChange={(e) => setProjectName(e.target.value)}
        style={{ padding: "10px", width: "300px" }}
      />

      <button
        onClick={createProject}
        style={{ padding: "10px", marginLeft: "10px" }}
      >
        Create Project
      </button>

      <h2 style={{ marginTop: "30px" }}>My Projects</h2>

      {projects.map((project) => (
        <div
          key={project.id}
          style={{
            background: "#f4f4f4",
            padding: "15px",
            marginTop: "10px",
            borderRadius: "8px",
          }}
        >
          {project.name}

          <button
            onClick={() => deleteProject(project.id)}
            style={{
              float: "right",
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default CreateProject;