# SathuBot — Simple Personal Chatbot

A beginner-friendly chatbot project made with **HTML, CSS and JavaScript**. It runs in your browser and works offline. No API key or installation is needed.

## Run it
1. Extract `SathuBot.zip`.
2. Open the folder.
3. Double-click `index.html` (or open it with Chrome).

## Customize your chatbot
- Change the chatbot name in `index.html`.
- Change its colors and layout in `style.css`.
- Add or modify responses inside `getBotReply()` in `script.js`.

## Example
Add a new response inside `getBotReply()`:

```js
if (text.includes("college")) {
  return "I'm studying at college today!";
}
```

This is a rule-based chatbot, not an AI model connected to the internet. It answers using the rules you define.
