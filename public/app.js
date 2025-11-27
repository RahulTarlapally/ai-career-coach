const API_CHAT = "/api/ai";
const API_RESUME = "/api/upload-resume";

const messagesDiv = document.getElementById("messages");
const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const resumeInput = document.getElementById("resumeInput");

let sessionId = crypto.randomUUID();

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    sendMessage();
  }
});

sendBtn.addEventListener("click", sendMessage);

// ---------- RESUME UPLOAD ----------
let resumeFile = null;

resumeInput.addEventListener("change", () => {
  resumeFile = resumeInput.files[0];
  addMessage("📎 Resume attached. Press Send to analyze.", "bot");
});

// ---------- MAIN SEND MESSAGE ----------
async function sendMessage() {
  const text = input.value.trim();

  // If resume is attached, analyze resume
  if (resumeFile) {
    addMessage("Analyzing your resume…", "user");

    const formData = new FormData();
    formData.append("resume", resumeFile);

    const res = await fetch(API_RESUME, {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    addMessage(data.analysis, "bot");

    resumeFile = null;
    input.value = "";
    return;
  }

  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  // CHAT
  const res = await fetch(API_CHAT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: text, sessionId })
  });

  const data = await res.json();

  // FIX: backend returns reply, not response
  addMessage(data.reply || data.response || "⚠️ No reply from AI", "bot");
}

// ---------- ADD MESSAGE TO UI ----------
function addMessage(text, role) {
  const div = document.createElement("div");
  div.className = `message ${role}`;
  div.textContent = text;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}
