export async function healthHandler(): Promise<Response> {
  return new Response(
    JSON.stringify({ status: "ok", time: Date.now() }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" }
    }
  );
}
