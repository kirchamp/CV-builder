// Cloudflare Worker Route: POST /api/ats (Edge ATS Keyword Scorer)
export const onRequestPost: PagesFunction = async (context) => {
  try {
    const body = await context.request.json() as any;
    const resume = body.resume || {};
    const jobDescription = (body.job_description || "").toLowerCase();

    // 1. Extract job keywords
    const jobWords = jobDescription.match(/\b[a-zA-Z0-9+#.-]{3,}\b/g) || [];
    const uniqueJobKeywords = Array.from(new Set(jobWords)).filter(
      (w) => !['the', 'and', 'for', 'with', 'you', 'will', 'are', 'that', 'this'].includes(w)
    );

    // 2. Extract resume text
    const resumeText = JSON.stringify(resume).toLowerCase();

    const matchedKeywords: string[] = [];
    const missingKeywords: string[] = [];

    uniqueJobKeywords.forEach((kw) => {
      if (resumeText.includes(kw)) {
        matchedKeywords.push(kw);
      } else {
        missingKeywords.push(kw);
      }
    });

    const matchRate = uniqueJobKeywords.length > 0
      ? Math.round((matchedKeywords.length / uniqueJobKeywords.length) * 100)
      : 85;

    return new Response(
      JSON.stringify({
        status: "success",
        edge_worker: "cloudflare-pages-functions",
        match_rate_percent: matchRate,
        matched_keywords: matchedKeywords.slice(0, 15),
        missing_keywords: missingKeywords.slice(0, 10),
        suggestions: missingKeywords.slice(0, 5).map((k) => `Consider adding "${k}" to your skills or summary.`)
      }),
      {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  } catch (error: any) {
    return new Response(
      JSON.stringify({ status: "error", message: error.message }),
      { status: 400, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
    );
  }
};

export const onRequestOptions: PagesFunction = async () => {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
};
