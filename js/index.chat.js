const POLL_INTERVAL = 3000;

function formatTime(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function renderMessages(listElement, messages) {
  listElement.innerHTML = "";

  if (!messages.length) {
    const empty = document.createElement("div");
    empty.className = "chat__message";
    empty.textContent = "No messages yet.";
    listElement.append(empty);
    return;
  }

  messages.forEach((message) => {
    const item = document.createElement("div");
    item.className = "chat__message";

    const text = document.createElement("div");
    text.textContent = message.text;

    const meta = document.createElement("div");
    meta.className = "chat__meta";
    meta.textContent = message.time ? formatTime(message.time) : "";

    item.append(text, meta);
    listElement.append(item);
  });
}

async function loadChat(listElement, statusElement) {
  try {
    const response = await fetch("/api/chat");
    const data = await response.json();
    renderMessages(listElement, data);
    statusElement.textContent = "";
  } catch (error) {
    statusElement.textContent = "Chat unavailable.";
  }
}

async function sendMessage(text, statusElement) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });

  if (!response.ok) {
    statusElement.textContent = "Failed to send message.";
  }
}

function initChat() {
  const listElement = document.querySelector(".chat__list");
  const formElement = document.querySelector(".chat__form");
  const inputElement = document.querySelector(".chat__input");
  const statusElement = document.querySelector(".chat__status");

  if (!listElement || !formElement || !inputElement || !statusElement) return;

  loadChat(listElement, statusElement);
  setInterval(() => loadChat(listElement, statusElement), POLL_INTERVAL);

  formElement.addEventListener("submit", async (event) => {
    event.preventDefault();
    const text = inputElement.value.trim();

    if (!text) return;

    await sendMessage(text, statusElement);
    inputElement.value = "";
    inputElement.focus();
    loadChat(listElement, statusElement);
  });
}

initChat();
