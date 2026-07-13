export async function GET() {
  try {
    // This endpoint is not available through the SDK, so we'll use fetch.
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GOOGLE_GENERATIVE_AI_API_KEY}`
    );

    const data = await res.json();

    return Response.json(data);
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : String(e) },
      { status: 500 }
    );
  }
}