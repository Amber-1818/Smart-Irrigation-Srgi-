from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)

CORS(app)

# -------------------------------
# AI CHATBOT ROUTE
# -------------------------------

@app.route("/chat", methods=["POST"])
def chat():

    data = request.json

    user_message = data.get("message")

    reply = ""

    msg = user_message.lower()

    if "water" in msg:
        reply = "Your crops need proper irrigation twice a day."

    elif "rice" in msg:
        reply = "Rice grows best in clay soil with high water retention."

    elif "wheat" in msg:
        reply = "Wheat grows best in loamy soil and cool temperature."

    elif "fertilizer" in msg:
        reply = "Use organic fertilizer for healthier crops."

    elif "soil" in msg:
        reply = "Testing soil moisture and nutrients is important."

    else:
        reply = "I am Smart Farming AI Assistant. Ask me about crops, soil, irrigation, or farming."

    return jsonify({
        "reply": reply
    })


# -------------------------------
# RUN SERVER
# -------------------------------

if __name__ == "__main__":
    app.run(debug=True)