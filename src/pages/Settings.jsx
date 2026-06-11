import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function Settings() {
  const [name, setName] = useState("");
  const [accent, setAccent] = useState("#2563eb");
  const [notifications, setNotifications] =
    useState(true);

  useEffect(() => {
    const saved =
      JSON.parse(
        localStorage.getItem(
          "settings"
        )
      ) || {};

    setName(saved.name || "");

    setAccent(
      saved.accent || "#2563eb"
    );

    setNotifications(
      saved.notifications ??
        true
    );
  }, []);

  const save = () => {
    localStorage.setItem(
      "settings",

      JSON.stringify({
        name,
        accent,
        notifications,
      })
    );

    alert("Settings Saved");
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "30px",
        }}
      >
        <h1>Settings</h1>

        <input
          placeholder="Display Name"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
          style={input}
        />

        <br />
        <br />

        <label>
          Accent Color
        </label>

        <br />

        <input
          type="color"
          value={accent}
          onChange={(e) =>
            setAccent(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <label>
          <input
            type="checkbox"
            checked={
              notifications
            }
            onChange={() =>
              setNotifications(
                !notifications
              )
            }
          />

          Enable Notifications
        </label>

        <br />
        <br />

        <button
          onClick={save}
          style={button}
        >
          Save Settings
        </button>
      </div>
    </>
  );
}

const input = {
  width: "300px",
  padding: "10px",
};

const button = {
  padding: "10px 20px",
};

export default Settings;