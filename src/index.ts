import { chatHandler } from "./endpoints/chat";
import { healthHandler } from "./endpoints/health";

export default {
  async fetch(request: Request, env: any) {
    const url = new URL(request.url);

    // Chat route
    if (url.pathname === "/api/ai" && request.method === "POST") {
      return chatHandler(request, env);
    }

    // Health check
    if (url.pathname === "/api/health") {
      return healthHandler();
    }

    // Static files
    if (url.pathname.startsWith("/")) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Not Found", { status: 404 });
  }
};
