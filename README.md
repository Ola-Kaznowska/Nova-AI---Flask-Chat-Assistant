# Nova AI – Flask Chat Assistant

Nova AI is a simple AI chat application built with Python, Flask, HTML, CSS, and JavaScript. It provides a modern chat interface and connects to a locally running AI model through Ollama.

# Features

Modern, responsive user interface.

Chat with a locally running AI model.

English interface and AI responses.

Create a new conversation.

Display messages in a chat-style layout.

No external API key required.

Uses Python's built-in urllib module for HTTP communication.

Requirements

# Before running the application, make sure you have installed:

# Python 3.9 or newer.

# Flask.

# Ollama.

# The llama3.2 model.

# Installation

# 1. Install Flask

# Open a terminal in the project folder and run:

pip install flask

2. Install Ollama

Download and install Ollama from:

# https://ollama.com/

3. Download the AI model

Open a terminal and run:

ollama pull llama3.2

4. Start Ollama

Make sure Ollama is running on your computer.

You can test the model with:

ollama run llama3.2

Running the Application

Open a terminal in the project directory.

Start the Flask server:

python app.py

Open your web browser.

Visit:

http://127.0.0.1:5000

Nova AI should now be ready to use!

Project Structure

nova-ai/
│
├── app.py
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── app.js
│
└── README.md

Technologies Used

Python – application backend.

Flask – web server and routing.

Ollama – local AI model runtime.

Llama 3.2 – language model.

HTML – application structure.

CSS – visual design and layout.

JavaScript – chat functionality.

urllib – communication with the Ollama API.

Troubleshooting

The AI does not respond

Make sure Ollama is running.

Check that the llama3.2 model is installed.

Verify that Ollama is available at http://127.0.0.1:11434.

Check the Flask terminal for error messages.

Flask cannot start

Make sure Flask is installed:

pip install flask

The model is missing

Download it again:

ollama pull llama3.2

Important Notes

The application runs locally on your computer.

Ollama must be running for AI responses to work.

The first response may take longer because the model needs to load.

No requests or python-dotenv packages are required.

License

This project is provided for educational and personal use.
