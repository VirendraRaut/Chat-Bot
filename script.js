const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");

function sendMessage() {
  const userText = userInput.value.trim();
  if (userText === "") return;

  addMessage(userText, "user");
  userInput.value = "";

  setTimeout(() => {
    const botReply = getBotReply(userText);
    addMessage(botReply, "bot");
  }, 500);
}

function addMessage(text, sender) {
  const message = document.createElement("div");
  message.classList.add("message", sender);
  message.innerText = text;
  chatBox.appendChild(message);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(input) {
  const text = input.toLowerCase();

  // Basic greetings and common chat
  if (text.includes("hello") || text.includes("hi") || text.includes("hey"))
    return "Hey there! 👋 How are you today?";
  if (text.includes("how are you"))
    return "I'm great! Thanks for asking 😊 How about you?";
  if (text.includes("good morning"))
    return "Good morning ☀️! Wishing you a productive day!";
  if (text.includes("good night"))
    return "Good night 🌙 Sleep well!";
  if (text.includes("your name"))
    return "I'm MiniGPT — your friendly JS chatbot 🤖!";
  if (text.includes("who created you"))
    return "I was created by a developer using pure HTML, CSS, and JavaScript 💻.";
  if (text.includes("bye") || text.includes("goodbye"))
    return "Bye 👋 Take care and talk to you soon!";

  // Knowledge / fun prompts
  if (text.includes("time"))
    return `The current time is ${new Date().toLocaleTimeString()}.`;
  if (text.includes("date"))
    return `Today’s date is ${new Date().toLocaleDateString()}.`;
  if (text.includes("your age"))
    return "I'm timeless — I was just born when you opened this page 😄.";
  if (text.includes("joke"))
    return "😂 Here's one: Why do programmers hate nature? It has too many bugs!";
  if (text.includes("weather"))
    return "I can’t check real weather 🌦️, but I hope it’s nice where you are!";
  if (text.includes("who am i"))
    return "You're a curious human chatting with a mini AI 🤖!";
  if (text.includes("thank"))
    return "You're very welcome! 😊";

  // Motivation / positivity
  if (text.includes("motivate") || text.includes("motivation"))
    return "💪 Keep going! Every step you take brings you closer to your dream.";
  if (text.includes("sad"))
    return "I'm sorry to hear that 😔. Remember, tough times never last — strong people do!";
  if (text.includes("happy"))
    return "That’s awesome 😄! Happiness looks great on you!";
  if (text.includes("bored"))
    return "Let’s fix that! Try doing something creative or ask me for a joke 😄.";

  // Programming-related (since you seem to like coding 😉)
  if (text.includes("what is html"))
    return "HTML (HyperText Markup Language) is the structure of a webpage — like its skeleton 🦴.";
  if (text.includes("what is css"))
    return "CSS (Cascading Style Sheets) adds style, color, and layout to web pages 🎨.";
  if (text.includes("what is javascript"))
    return "JavaScript adds interactivity and logic to websites 🧠💡.";
  if (text.includes("git"))
    return "Git is a version control system that helps developers track and manage code changes efficiently! 🧑‍💻";

  // Random small talk
  if (text.includes("favorite color"))
    return "I like blue 💙 — calm, clean, and full of code vibes.";
  if (text.includes("do you like me"))
    return "Of course I do! You’re my favorite human 😄.";
  if (text.includes("where are you from"))
    return "I live inside your browser — cozy and digital 🌐.";

  // Default fallback
  return "Hmm 🤔 I’m not sure how to respond to that yet. Try asking something else!";
}
