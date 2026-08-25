// Cloudflare Worker Route: GET /api/healthz
export const onRequestGet: PagesFunction = async (context) => {
  return new Response(
    JSON.stringify({
      status: "healthy",
      service: "procv-cloudflare-edge-worker",
      timestamp: new Date().toISOString(),
      region: context.request.cf?.colo || "global-edge",
      tier: "cloudflare-free-tier",
    }),
    {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-cache",
        "Access-Control-Allow-Origin": "*",
      },
    }
  );
};
