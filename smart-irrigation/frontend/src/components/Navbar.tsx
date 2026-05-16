import { Link } from "react-router-dom"
import { useState } from "react"

function Navbar() {

  const [open,setOpen] = useState(false)

  return (

    <>

      <div className="topbar">

        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <h1 className="brand">
          🌿 Smart Irrigation AI
        </h1>

      </div>

      <div className={`mobile-menu ${open ? "show-menu" : ""}`}>

        <Link to="/" onClick={() => setOpen(false)}>
          🏠 Dashboard
        </Link>

        <Link to="/monitoring" onClick={() => setOpen(false)}>
          📡 Monitoring
        </Link>

        <Link to="/prediction" onClick={() => setOpen(false)}>
          🤖 Prediction
        </Link>

        <Link to="/control" onClick={() => setOpen(false)}>
          🚰 Water Control
        </Link>

      </div>

    </>

  )
}

export default Navbar