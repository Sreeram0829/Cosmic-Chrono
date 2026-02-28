from transformers import pipeline
from flask import Flask, request, jsonify
from flask_cors import CORS

# Initialize Flask
app = Flask(__name__)
CORS(app)

# Load lightweight AI model (first time downloads ~200MB)
print("⏳ Loading AI model, please wait...")
chatbot = pipeline("text2text-generation", model="google/flan-t5-small")
print("✅ AI model loaded!")

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    prompt = data.get("message", "")

    if not prompt.strip():
        return jsonify({"reply": "⚠️ Please enter a valid message."})

    try:
        response = chatbot(prompt, max_length=100)
        reply = response[0]["generated_text"]
        return jsonify({"reply": reply})
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"reply": "⚠️ AI processing failed."}), 500

if __name__ == "__main__":
    app.run(port=5000)
