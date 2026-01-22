const sessionId = crypto.randomUUID();

async function send() {
  const msg = document.getElementById("msg").value;

  const res = await fetch("/api", {
    method: "POST",
    body: JSON.stringify({ message: msg, sessionId })
  });

  const data = await res.json();
  document.getElementById("chat").textContent +=
    `You: ${msg}\nAI: ${data.reply}\n\n`;
}
