import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

function Profile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const user =
      JSON.parse(
        localStorage.getItem("user")
      ) || {};

    setName(user.name || "");
    setEmail(user.email || "");
  }, []);

  const saveProfile = () => {
    localStorage.setItem(
      "user",
      JSON.stringify({
        name,
        email,
      })
    );

    alert("Profile Saved");
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "30px",
        }}
      >
        <h1>My Profile</h1>

        <input
          value={name}
          placeholder="Name"
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
          style={input}
        />

        <br />
        <br />

        <input
          value={email}
          placeholder="Email"
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
          style={input}
        />

        <br />
        <br />

        <button
          onClick={saveProfile}
          style={button}
        >
          Save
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

export default Profile;