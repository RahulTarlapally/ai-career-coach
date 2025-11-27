export async function chatHandler(request: Request, env: any): Promise<Response> {
  try {
    const { message } = await request.json();

    const lower = message.toLowerCase();

    // 🔥 Detect job-matching intent
    const jobIntent =
      lower.includes("job match") ||
      lower.includes("find me a job") ||
      lower.includes("career") ||
      lower.includes("suggest a job") ||
      lower.includes("roles for me") ||
      lower.includes("skills to learn") ||
      lower.includes("what job") ||
      lower.includes("roadmap") ||
      lower.includes("backend") ||
      lower.includes("skills gap");

    let prompt = "";

    if (jobIntent) {
      prompt = `
You are an advanced AI Career Coach. The user is asking for personalized job-matching and skill analysis.

User input:
"${message}"

Provide the following in a clean structured format:

1. Recommended job titles (5–7)
2. Skill strengths the user already has
3. Skill gaps they need to fill
4. A realistic 30-day, 60-day, and 90-day learning roadmap
5. ATS keywords to include on resume
6. Tools, frameworks, and technologies to learn
7. Optional: approximate salary range for the suggested roles (based on U.S. averages)

Make the response direct, professional, and tailored to the user.
      `;
    } else {
      // Normal chat mode
      prompt = `
You are an AI Career Coach. The user said:

"${message}"

Reply in a friendly and helpful tone.
      `;
    }

    const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
      prompt,
      max_tokens: 750
    });

    const response =
      result.response ||
      result.output_text ||
      result.output ||
      "I'm here to help!";

    return new Response(JSON.stringify({ response }), {
      headers: { "Content-Type": "application/json" },
    });

  } catch (err) {
    console.error("CHAT ERROR:", err);
    return new Response(JSON.stringify({ error: "Something went wrong." }), {
      status: 500,
    });
  }
}
