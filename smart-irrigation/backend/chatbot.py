import google.generativeai as genai

# API Key
genai.configure(api_key="AIzaSyD1sqFw2WmxB3PYyr-TxMAVxrPgd1TMEWQ")

model = genai.GenerativeModel("gemini-1.5-flash")

def ask_ai(question):

    response = model.generate_content(
        f"""
        You are an agriculture expert AI.

        Help farmers with:
        - crops
        - irrigation
        - fertilizers
        - farming
        - soil
        - diseases

        Farmer Question:
        {question}
        """
    )

    return response.text