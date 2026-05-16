import { useState } from "react"
import axios from "axios"

function AIChat() {

  const [message, setMessage] = useState("")
  const [reply, setReply] = useState("")

  const sendMessage = async () => {

    try {

      const response = await axios.post(
        "http://127.0.0.1:5000/chat",
        {
          message: message
        }
      )

      setReply(response.data.reply)

    }

    catch(error){

      console.log(error)

      alert("Backend Error")
    }
  }

  return (

    <div style={{
      marginLeft: "260px",
      minHeight: "100vh",
      padding: "40px",
      background: "linear-gradient(to right,#021B35,#0F5132)",
      color: "white"
    }}>

      <h1 style={{
        fontSize: "50px"
      }}>
        🤖 Farmer AI Assistant
      </h1>

      <textarea

        value={message}

        onChange={(e)=>setMessage(e.target.value)}

        placeholder="Ask any farming question..."

        style={{
          width: "80%",
          height: "200px",
          marginTop: "30px",
          padding: "20px",
          fontSize: "20px",
          borderRadius: "15px",
          border: "none"
        }}
      />

      <br />

      <button

        onClick={sendMessage}

        style={{
          marginTop: "20px",
          padding: "18px 40px",
          background: "limegreen",
          border: "none",
          borderRadius: "12px",
          color: "white",
          fontSize: "20px",
          cursor: "pointer"
        }}
      >
        Ask AI
      </button>

      {

        reply && (

          <div style={{
            marginTop: "40px",
            background: "#1E293B",
            padding: "30px",
            borderRadius: "20px",
            width: "80%"
          }}>

            <h2>AI Response</h2>

            <p style={{
              fontSize: "20px",
              lineHeight: "35px"
            }}>
              {reply}
            </p>

          </div>
        )
      }

    </div>
  )
}

export default AIChat