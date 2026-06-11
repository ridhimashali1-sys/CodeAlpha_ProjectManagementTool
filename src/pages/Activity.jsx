import Navbar from "../components/Navbar";

function Activity() {
  const activities =
    JSON.parse(
      localStorage.getItem("activities")
    ) || [];

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "30px",
        }}
      >
        <h1>Activity History</h1>

        {activities.length === 0 ? (
          <p>No activity yet</p>
        ) : (
          activities.map(
            (
              activity,
              index
            ) => (
              <div
                key={index}
                style={{
                  background:
                    "white",

                  padding:
                    "15px",

                  marginTop:
                    "10px",

                  borderRadius:
                    "10px",

                  boxShadow:
                    "0 2px 8px rgba(0,0,0,.1)",
                }}
              >
                {activity}
              </div>
            )
          )
        )}
      </div>
    </>
  );
}

export default Activity;