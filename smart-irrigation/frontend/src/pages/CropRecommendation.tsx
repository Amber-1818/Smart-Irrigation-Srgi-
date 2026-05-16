import { useState } from "react"
import axios from "axios"

function CropRecommendation() {

  const [formData, setFormData] = useState({
    N: "",
    P: "",
    K: "",
    temperature: "",
    humidity: "",
    ph: "",
    rainfall: ""
  })

  const [result, setResult] = useState("")

  const handleChange = (e:any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const predictCrop = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/predict_crop",
        {
          N: Number(formData.N),
          P: Number(formData.P),
          K: Number(formData.K),
          temperature: Number(formData.temperature),
          humidity: Number(formData.humidity),
          ph: Number(formData.ph),
          rainfall: Number(formData.rainfall)
        }
      )

      setResult(response.data.recommended_crop)

    } catch(error) {
      console.log(error)
      alert("Backend Error")
    }
  }

  return (

    <div style={{
      marginLeft: "280px",
      minHeight: "100vh",
      padding: "40px",
      background: "linear-gradient(to right,#021B35,#0F5132)",
      color: "white"
    }}>

      <h1 style={{
        fontSize: "50px",
        marginBottom: "40px"
      }}>
        🌾 AI Crop Recommendation
      </h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2,1fr)",
        gap: "20px"
      }}>

        {
          Object.keys(formData).map((item)=>(
            <input
              key={item}
              name={item}
              placeholder={item}
              onChange={handleChange}

              style={{
                padding: "18px",
                borderRadius: "12px",
                border: "none",
                fontSize: "18px",
                background: "#1E293B",
                color: "white"
              }}
            />
          ))
        }

      </div>

      <button
        onClick={predictCrop}

        style={{
          marginTop: "30px",
          padding: "18px 40px",
          borderRadius: "12px",
          border: "none",
          background: "limegreen",
          color: "white",
          fontSize: "20px",
          cursor: "pointer"
        }}
      >
        Predict Best Crop
      </button>

      {
        result && (

          <div style={{
            marginTop: "40px",
            background: "#1E293B",
            padding: "30px",
            borderRadius: "20px",
            width: "500px"
          }}>

            <h2>✅ Recommended Crop</h2>

            <h1 style={{
              color: "lightgreen",
              fontSize: "45px"
            }}>
              {result}
            </h1>

          </div>
        )
      }

    </div>
  )
}

export default CropRecommendation