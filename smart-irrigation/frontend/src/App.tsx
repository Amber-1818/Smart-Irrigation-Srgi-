import { BrowserRouter, Routes, Route } from "react-router-dom"

import Sidebar from "./components/Sidebar"
import AIChat from "./pages/AIChat"

import Dashboard from "./pages/Dashboard"
import Monitoring from "./pages/Monitoring"
import Prediction from "./pages/Prediction"
import Control from "./pages/Control"
import CropRecommendation from "./pages/CropRecommendation"

function App() {

  return (

    <BrowserRouter>

      <div style={{
        display: "flex",
        minHeight: "100vh",
        background: "linear-gradient(to right,#021B35,#0F5132)"
      }}>

        <Sidebar />

        <div style={{
          flex: 1,
          marginLeft: "260px"
        }}>

          <Routes>

            <Route path="/" element={<Dashboard />} />

            <Route path="/monitoring" element={<Monitoring />} />

            <Route path="/prediction" element={<Prediction />} />

            <Route path="/control" element={<Control />} />

            <Route path="/crop" element={<CropRecommendation />} />
<Route path="/chatbot" element={<AIChat />} />
          </Routes>

        </div>

      </div>

    </BrowserRouter>
  )
}

export default App