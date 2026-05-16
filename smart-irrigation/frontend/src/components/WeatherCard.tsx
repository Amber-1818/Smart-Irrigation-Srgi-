import { useEffect, useState } from "react"

import { getWeatherData } from "../services/weatherApi"

function WeatherCard() {

  const [weather, setWeather] = useState<any>(null)

  useEffect(() => {

    const fetchWeather = async () => {

      const data = await getWeatherData()

      setWeather(data)

    }

    fetchWeather()

  }, [])

  if (!weather) {

    return (

      <div className="
        bg-slate-900
        mt-8
        p-8
        rounded-3xl
      ">
        Loading Weather...
      </div>

    )
  }

  return (

    <div className="
      bg-slate-900
      mt-8
      p-8
      rounded-3xl
    ">

      <h2 className="
        text-3xl
        font-bold
        mb-6
        text-cyan-400
      ">
        🌦 Live Weather
      </h2>

      <div className="flex justify-between">

        <div>

          <h1 className="
            text-6xl
            font-bold
          ">
            {weather.main.temp}°C
          </h1>

          <p className="mt-2 text-slate-400">
            {weather.weather[0].description}
          </p>

        </div>

        <div className="text-right">

          <p>
            Humidity: {weather.main.humidity}%
          </p>

          <p>
            Wind: {weather.wind.speed} km/h
          </p>

        </div>

      </div>

    </div>
  )
}

export default WeatherCard