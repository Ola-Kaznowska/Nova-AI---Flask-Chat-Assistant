
import os
import json
import urllib.request
import urllib.error

from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

OLLAMA_URL = "http://localhost:11434"
OLLAMA_MODEL = "llama3.2"

SYSTEM_PROMPT = """
You are Nova AI, a helpful and intelligent AI assistant.
Always respond in English unless the user requests another language.
Be friendly, clear and professional.
"""

@app.route("/")
def index():
    return render_template("index.html", model=OLLAMA_MODEL)


@app.route("/api/chat", methods=["POST"])
def chat():
    data = request.get_json()
    messages = data.get("messages", [])

    if not messages:
        return jsonify(error="Please enter a message."), 400

    payload = {
        "model": OLLAMA_MODEL,
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT}
        ] + messages[-20:],
        "stream": False
    }

    try:
        req = urllib.request.Request(
            f"{OLLAMA_URL}/api/chat",
            data=json.dumps(payload).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST"
        )

        with urllib.request.urlopen(req, timeout=120) as response:
            result = json.loads(response.read().decode("utf-8"))

        answer = result["message"]["content"]

        return jsonify(reply=answer)

    except urllib.error.URLError:
        return jsonify(
            error="Cannot connect to Ollama. Please start Ollama."
        ), 503

    except Exception:
        return jsonify(
            error="Something went wrong. Please try again."
        ), 500


if __name__ == "__main__":
    app.run(debug=True)