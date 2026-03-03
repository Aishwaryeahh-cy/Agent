# Multilingual Cybersecurity Incident Reporting App

## Overview
A minimal full‑stack web application that lets users report a cybersecurity incident in one of several Indian languages. The frontend captures voice input, sends the complaint to a FastAPI backend which analyses it using the Gemini 3.1 Pro model and returns a structured response in the selected language.

## Folder Structure
```
multilingual_incident_report/
│   README.md
│   requirements.txt
│   main.py
│
├───frontend
│       index.html
│       style.css
│       script.js
```

## Prerequisites
- Python 3.9+ installed
- An environment variable `GEMINI_API_KEY` containing a valid Google Gemini API key

## Setup
1. Open a terminal and navigate to the project folder:
   ```bash
   cd "C:/Users/91961/OneDrive/Desktop/Anti New/multilingual_incident_report"
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Start the FastAPI server:
   ```bash
   uvicorn main:app --reload
   ```
   The server will be available at `http://127.0.0.1:8000`.

4. Open the frontend:
   - Open `frontend/index.html` in a modern browser (Chrome/Edge recommended).
   - Select a language, click the microphone icon, speak your complaint, then press **Submit**.
   - The AI response will appear below in the chosen language.

## Notes
- The app uses the browser's `SpeechRecognition` API; if the browser does not support it, a fallback message is shown.
- No database or authentication is used – everything runs locally.
- The Gemini API key is read from `os.getenv("GEMINI_API_KEY")`. Set it before running the server, e.g.:
  ```bash
  set GEMINI_API_KEY=your_key_here   # Windows PowerShell
  ```
