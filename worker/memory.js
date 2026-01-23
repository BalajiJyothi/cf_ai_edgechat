export class ChatMemory {
  constructor(state) {
    this.state = state;
  }

  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/get") {
      const history = await this.state.storage.get("history") || [];
      return Response.json(history);
    }

    if (url.pathname === "/set") {
      const { messages } = await request.json();
      await this.state.storage.put("history", messages);
      return new Response("OK");
    }

    return new Response("Not found", { status: 404 });
  }
}
