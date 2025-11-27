import { TaskList } from "./taskList.ts";
import { TaskCreate } from "./taskCreate.ts";
import { TaskFetch } from "./taskFetch.ts";
import { TaskDelete } from "./taskDelete.ts";




export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);

    if (url.pathname === "/api/tasks" && req.method === "GET") {
      return new TaskList().handle(req, env, ctx);
    }

    if (url.pathname === "/api/tasks" && req.method === "POST") {
      return taskCreate(req, env, ctx);
    }

    if (url.pathname.startsWith("/api/tasks/") && req.method === "GET") {
      return taskFetch(req, env, ctx);
    }

    if (url.pathname.startsWith("/api/tasks/") && req.method === "DELETE") {
      return taskDelete(req, env, ctx);
    }

    return new Response("Not found", { status: 404 });
  }
};
