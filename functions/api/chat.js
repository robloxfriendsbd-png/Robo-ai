
export async function onRequestPost({ request, env }) {
  try {
    if (!env.AI) {
      return Response.json({
        error: "AI service is not connected yet."
      }, { status: 503 });
    }

    const body = await request.json();
    const message = body.message;

    if (typeof message !== "string" || !message.trim()) {
      return Response.json({
        error: "Please enter a message."
      }, { status: 400 });
    }

    if (message.length > 10000) {
      return Response.json({
        error: "Message is too long."
      }, { status: 400 });
    }

    const result = await env.AI.run(
      "@cf/meta/llama-3.1-8b-instruct",
      {
        messages: [
          {
            role: "system",
            content: "You are ROBO AI, a helpful, intelligent and friendly AI assistant. Give clear, accurate and useful answers. Support English and Bengali."
          },
          {
            role: "user",
            content: message.trim()
          }
        ]
      }
    );

    return Response.json({
      success: true,
      reply: result.response || "No response received."
    });

  } catch (error) {
    return Response.json({
      error: "AI service error. Please try again."
    }, { status: 500 });
  }
}
