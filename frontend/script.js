console.log("SCRIPT LOADED");

const micBtn = document.getElementById("micBtn");
const transcript = document.getElementById("transcript");

let recognition;
let isRecording = false;

micBtn.addEventListener("click", () => {

    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Speech recognition not supported in this browser.");
        return;
    }

    if (!recognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            console.log("Mic started");
            isRecording = true;
            micBtn.textContent = "⏹ Stop";
        };

        recognition.onresult = (event) => {
            const text = event.results[0][0].transcript;
            transcript.value = text;
            console.log("Heard:", text);
        };

        recognition.onerror = (event) => {
            console.log("Error:", event.error);
        };

        recognition.onend = () => {
            console.log("Mic ended");
            isRecording = false;
            micBtn.textContent = "🎤 Speak";
        };
    }

    if (!isRecording) {
        recognition.start();
    } else {
        recognition.stop();
    }
});