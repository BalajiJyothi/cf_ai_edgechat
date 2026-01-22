import { ChatMemory } from "./memory";

export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405 });
    }

    const { message, sessionId } = await request.json();

    const id = env.CHAT_MEMORY.idFromName(sessionId);
    const memory = env.CHAT_MEMORY.get(id);

    // Get previous messages
    const historyResponse = await memory.fetch("https://memory/get");
    const history = await historyResponse.json();

    // Add user message
    history.push({ role: "user", content: message });

    // Call Workers AI (Llama 3.3)
    const aiResponse = await env.AI.run(
      "@cf/meta/llama-3.3-70b-instruct",
      { messages: history }
    );

    const reply = aiResponse.response;

    history.push({ role: "assistant", content: reply });

    // Save updated history
    await memory.fetch("https://memory/set", {
      method: "POST",
      body: JSON.stringify({ messages: history })
    });

    return Response.json({ reply });
  }
};

export { ChatMemory };
