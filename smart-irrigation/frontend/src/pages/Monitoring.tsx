function Monitoring() {

  return (

    <div className="page-container">

      <h1 className="page-heading">
        📡 Live Farm Monitoring
      </h1>

      <div className="card-grid">

        <div className="card">

          <h2>🌱 Soil Moisture</h2>

          <p>34%</p>

          <div
            style={{
              width: "100%",
              height: "12px",
              background: "#1e293b",
              borderRadius: "20px",
              marginTop: "20px"
            }}
          >

            <div
              style={{
                width: "34%",
                height: "100%",
                background: "#22c55e",
                borderRadius: "20px"
              }}
            ></div>

          </div>

        </div>

        <div className="card">

          <h2>🌡 Temperature</h2>

          <p>29°C</p>

          <div
            style={{
              width: "100%",
              height: "12px",
              background: "#1e293b",
              borderRadius: "20px",
              marginTop: "20px"
            }}
          >

            <div
              style={{
                width: "70%",
                height: "100%",
                background: "#f97316",
                borderRadius: "20px"
              }}
            ></div>

          </div>

        </div>

        <div className="card">

          <h2>💧 Humidity</h2>

          <p>61%</p>

          <div
            style={{
              width: "100%",
              height: "12px",
              background: "#1e293b",
              borderRadius: "20px",
              marginTop: "20px"
            }}
          >

            <div
              style={{
                width: "61%",
                height: "100%",
                background: "#3b82f6",
                borderRadius: "20px"
              }}
            ></div>

          </div>

        </div>

      </div>

      <div
        className="card"
        style={{
          marginTop: "40px"
        }}
      >

        <h2>
          🚜 Farm Status
        </h2>

        <div
          style={{
            marginTop: "25px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px"
          }}
        >

          <div
            style={{
              background: "#0f172a",
              padding: "20px",
              borderRadius: "20px"
            }}
          >
            <h3>Water Pump</h3>
            <p style={{ color: "#22c55e", marginTop: "10px" }}>
              ACTIVE
            </p>
          </div>

          <div
            style={{
              background: "#0f172a",
              padding: "20px",
              borderRadius: "20px"
            }}
          >
            <h3>Tank Level</h3>
            <p style={{ color: "#38bdf8", marginTop: "10px" }}>
              78%
            </p>
          </div>

          <div
            style={{
              background: "#0f172a",
              padding: "20px",
              borderRadius: "20px"
            }}
          >
            <h3>Weather</h3>
            <p style={{ color: "#facc15", marginTop: "10px" }}>
              Cloudy
            </p>
          </div>

        </div>

      </div>

    </div>

  )
}

export default Monitoring