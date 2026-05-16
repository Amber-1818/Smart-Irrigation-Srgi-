function Prediction() {
  return (
    <div style={{ padding: "30px", color: "white" }}>
      <h1>AI Prediction System</h1>

      <div
        style={{
          background: "#1e293b",
          padding: "25px",
          borderRadius: "15px",
          marginTop: "20px"
        }}
      >
        <h2>Prediction Result</h2>

        <p>🌱 Soil Moisture is LOW</p>
        <p>🚰 Irrigation Required</p>

        <div
          style={{
            background: "green",
            color: "white",
            padding: "15px",
            borderRadius: "10px",
            marginTop: "20px",
            fontSize: "20px",
            fontWeight: "bold"
          }}
        >
          Water Needed
        </div>
      </div>
    </div>
  )
}

export default Prediction