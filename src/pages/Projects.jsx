import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function Projects() {
  const [projects, setProjects] =
    useState([]);

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("all");

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem(
          "projects"
        )
      ) || [];

    setProjects(saved);
  }, []);

  const removeProject = (
    id
  ) => {
    const updated =
      projects.filter(
        (
          project
        ) =>
          project.id !== id
      );

    setProjects(
      updated
    );

    localStorage.setItem(
      "projects",
      JSON.stringify(
        updated
      )
    );
  };

  const filtered =
    projects.filter(
      (
        project
      ) => {
        const matchSearch =
          project.name
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const matchStatus =
          filter ===
            "all" ||
          project.status ===
            filter;

        return (
          matchSearch &&
          matchStatus
        );
      }
    );

  return (
    <>
      <Navbar />

      <div
        style={{
          padding:
            "30px",
        }}
      >
        <h1>
          Projects
        </h1>

        <input
          placeholder="Search Project"
          value={
            search
          }
          onChange={(
            e
          ) =>
            setSearch(
              e.target
                .value
            )
          }
          style={
            input
          }
        />

        <select
          value={
            filter
          }
          onChange={(
            e
          ) =>
            setFilter(
              e.target
                .value
            )
          }
          style={{
            ...input,
            width:
              "180px",
            marginLeft:
              "10px",
          }}
        >
          <option value="all">
            All
          </option>

          <option value="active">
            Active
          </option>

          <option value="completed">
            Completed
          </option>
        </select>

        <button
          onClick={() => {
            setSearch(
              ""
            );

            setFilter(
              "all"
            );
          }}
          style={{
            marginLeft:
              "10px",

            padding:
              "10px",
          }}
        >
          Clear
        </button>

        <br />
        <br />

        {filtered.length ===
        0 ? (
          <h3>
            No Projects
          </h3>
        ) : (
          filtered.map(
            (
              project
            ) => (
              <div
                key={
                  project.id
                }
                style={
                  card
                }
              >
                <h3>
                  {
                    project.name
                  }
                </h3>

                <p>
                  {
                    project.description
                  }
                </p>

                <p>
                  Status:
                  {" "}
                  {
                    project.status
                  }
                </p>

                <button
                  onClick={() =>
                    removeProject(
                      project.id
                    )
                  }
                >
                  Delete
                </button>
              </div>
            )
          )
        )}
      </div>
    </>
  );
}

const input = {
  padding: "10px",
  width: "250px",
};

const card = {
  background:
    "white",

  padding:
    "20px",

  marginTop:
    "15px",

  borderRadius:
    "10px",

  boxShadow:
    "0 0 10px rgba(0,0,0,.1)",
};

export default Projects;