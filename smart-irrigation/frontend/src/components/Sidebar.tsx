import { Link } from "react-router-dom"

function Sidebar() {

  return (

    <div style={{
      width: "260px",
      height: "100vh",
      background: "#0F172A",
      position: "fixed",
      left: 0,
      top: 0,
      padding: "20px",
      color: "white"
    }}>

      <h1 style={{
        color: "lightgreen",
        marginBottom: "40px"
      }}>
        🌱 Smart AI
      </h1>

      <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "20px"
      }}>

        <Link to="/" style={linkStyle}>
          🏠 Dashboard
        </Link>

        <Link to="/monitoring" style={linkStyle}>
          📡 Monitoring
        </Link>

        <Link to="/prediction" style={linkStyle}>
          🤖 AI Prediction
        </Link>

        <Link to="/control" style={linkStyle}>
          💧 Water Control
        </Link>

        <Link to="/crop" style={linkStyle}>
          🌾 Crop AI
        </Link>
        <Link to="/chatbot" style={linkStyle}>
  🤖 AI Assistant
</Link>

      </div>

    </div>
  )
}

const linkStyle = {
  textDecoration: "none",
  color: "white",
  background: "#1E293B",
  padding: "18px",
  borderRadius: "12px",
  fontSize: "18px"
}

export default Sidebar