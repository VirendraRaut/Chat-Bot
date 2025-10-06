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
  const text = input.toLowerCase().trim();
  const numbers = text.match(/-?\d+(\.\d+)?/g)?.map(Number);
  const hasNumbers = numbers && numbers.length > 0;

  // ========== 🔢 Math Operations ==========
  if (text.includes("add") || text.includes("sum") || text.includes("plus")) {
    if (!hasNumbers) return "Please tell me numbers to add 😅";
    const result = numbers.reduce((a, b) => a + b, 0);
    return `The sum of ${numbers.join(", ")} is ${result}.`;
  }

  if (text.includes("subtract") || text.includes("minus")) {
    if (numbers.length < 2) return "Please give at least two numbers to subtract 😅";
    const result = numbers.reduce((a, b) => a - b);
    return `The result of subtracting ${numbers.slice(1).join(", ")} from ${numbers[0]} is ${result}.`;
  }

  if (text.includes("multiply") || text.includes("product") || text.includes("times")) {
    if (!hasNumbers) return "Please tell me numbers to multiply 😅";
    const result = numbers.reduce((a, b) => a * b, 1);
    return `The product of ${numbers.join(", ")} is ${result}.`;
  }

  if (text.includes("divide") || text.includes("divided")) {
    if (numbers.length < 2) return "Please give at least two numbers to divide 😅";
    const result = numbers.reduce((a, b) => a / b);
    return `The result of dividing ${numbers.join(" ÷ ")} is ${result.toFixed(4)}.`;
  }

  // direct math like "2 + 3 * 5"
  if (/^[0-9+\-*/().\s]+$/.test(text)) {
    try {
      const result = eval(text);
      return `The result is ${result}`;
    } catch {
      return "Hmm, that looks like an invalid math expression 🤔";
    }
  }

  // ========== 💬 Chat Responses ==========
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

  // ========== 🧠 Knowledge / Fun ==========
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

  // ========== 💪 Motivation / Positivity ==========
  if (text.includes("motivate") || text.includes("motivation"))
    return "💪 Keep going! Every step you take brings you closer to your dream.";
  if (text.includes("sad"))
    return "I'm sorry to hear that 😔. Remember, tough times never last — strong people do!";
  if (text.includes("happy"))
    return "That’s awesome 😄! Happiness looks great on you!";
  if (text.includes("bored"))
    return "Let’s fix that! Try doing something creative or ask me for a joke 😄.";

  // ========== 💻 Programming ==========
  if (text.includes("what is html"))
    return "HTML (HyperText Markup Language) is the structure of a webpage — like its skeleton 🦴.";
  if (text.includes("what is css"))
    return "CSS (Cascading Style Sheets) adds style, color, and layout to web pages 🎨.";
  if (text.includes("what is javascript"))
    return "JavaScript adds interactivity and logic to websites 🧠💡.";
  if (text.includes("git"))
    return "Git is a version control system that helps developers track and manage code changes efficiently! 🧑‍💻";

  // ========== 🎨 Random Small Talk ==========
  if (text.includes("favorite color"))
    return "I like blue 💙 — calm, clean, and full of code vibes.";
  if (text.includes("do you like me"))
    return "Of course I do! You’re my favorite human 😄.";
  if (text.includes("where are you from"))
    return "I live inside your browser — cozy and digital 🌐.";

  // ========== 🤔 Default ==========
  return "Hmm 🤔 I’m not sure how to respond to that yet. Try asking something else!";
}
