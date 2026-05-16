import axios from "axios"

const API_KEY = "d4628f07854b5b8f30cdb782a9ed61f9"

export const getWeatherData = async () => {

  try {

    const response = await axios.get(

      `https://api.openweathermap.org/data/2.5/weather?q=Bhopal&appid=${API_KEY}&units=metric`

    )

    return response.data

  }

  catch (error) {

    console.log(error)

  }

}