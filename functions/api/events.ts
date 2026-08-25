// Cloudflare Worker Route: POST /api/events (Edge Event Collector)
export const onRequestPost: PagesFunction = async (context) => {
  try {
    const eventData = await context.request.json() as any;
    const enrichedEvent = {
      event_id: `cf-evt-${Date.now()}`,
      received_at: new Date().toISOString(),
      edge_colo: context.request.cf?.colo || "global",
      client_country: context.request.cf?.country || "unknown",
      event: eventData,
    };

    return new Response(
      JSON.stringify({ status: "acknowledged", event: enrichedEvent }),
      { headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ status: "error", message: error.message }),
      { status: 400, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
    );
  }
};
