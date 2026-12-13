const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const messages = document.getElementById("chat-messages");
const clearButton = document.getElementById("clear-btn");

function addMessage(text, sender) {
  const row = document.createElement("div");
  row.className = `message ${sender}`;
  const bubble = document.createElement("div");
  bubble.className = "bubble";
  // Use textContent for user-provided text to avoid interpreting HTML.
  bubble.textContent = text;
  row.appendChild(bubble);
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
}

function getBotReply(rawText) {
  const text = rawText.toLowerCase().trim();

  if (/^(hi|hello|hey|hii|hlo)\b/.test(text)) {
    return "Hey there! 😊 How can I help you?";
  }
  if (text.includes("your name") || text === "name") {
    return "I'm SathuBot, your simple personal chatbot.";
  }
  if (text.includes("who are you") || text === "about") {
    return "I'm SathuBot, a small chatbot built with HTML, CSS and JavaScript. I work right in your browser.";
  }
  if (text.includes("how are you")) {
    return "I'm doing great! Thanks for asking. How are you?";
  }
  if (text.includes("time")) {
    return "Your device time is " + new Date().toLocaleTimeString() + ".";
  }
  if (text.includes("date") || text.includes("today")) {
    return "Today's date is " + new Date().toLocaleDateString() + ".";
  }
  if (text.includes("joke")) {
    return "Why did the computer go to the doctor? It had a virus! 🤖";
  }
  if (text.includes("thank")) {
    return "You're welcome! ✨";
  }
  if (text.includes("help")) {
    return "Try asking: What's your name? / How are you? / What time is it? / Tell me a joke. You can also edit my replies in script.js.";
  }
  if (text.includes("bye") || text.includes("goodbye")) {
    return "See you soon! Take care 👋";
  }

  return "I'm still a basic chatbot, so I don't know that yet. Try typing 'help' or add a new reply in script.js.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  // Small delay makes the reply feel more conversational.
  setTimeout(() => addMessage(getBotReply(text), "bot"), 250);
});

clearButton.addEventListener("click", () => {
  messages.replaceChildren();
  addMessage("Conversation cleared! What would you like to talk about?", "bot");
  input.focus();
});
