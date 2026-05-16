import WeatherCard from "../components/WeatherCard"
import WaterTank from "../components/WaterTank"
import AnalyticsChart from "../components/AnalyticsChart"
import FarmMap from "../components/FarmMap"

function Dashboard() {

  return (

    <div>

      <h1 className="page-title">
        Smart Irrigation AI Dashboard
      </h1>

      <div className="card-grid">

        <div className="card">

          <h2>
            🌱 Soil Moisture
          </h2>

          <p>
            32%
          </p>

        </div>

        <div className="card">

          <h2>
            🌡 Temperature
          </h2>

          <p>
            27°C
          </p>

        </div>

        <div className="card">

          <h2>
            💧 Humidity
          </h2>

          <p>
            61%
          </p>

        </div>

      </div>

      <div className="prediction-box">

        <h1>
          AI Irrigation Decision
        </h1>

        <div className="result">
          🚰 Water Needed
        </div>

      </div>

      <div className="weather-box">

        <WeatherCard />

      </div>

      <WaterTank />

      <AnalyticsChart />

      <div className="map-box">

        <FarmMap />

      </div>

    </div>

  )
}

export default Dashboard