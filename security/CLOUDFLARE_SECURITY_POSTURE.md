# Cloudflare Free Tier Hosting & Security Posture Guide

## 🌐 Public Access URL
- **Cloudflare Pages Production URL**: `https://procv-community-builder.pages.dev`
- **Custom Community Domain**: `https://procv.org` (optional DNS CNAME)

---

## 🔒 Cloudflare Edge Security Hardening (Free Tier)

### 1. Web Application Firewall (WAF) & Managed Rules
- **Managed Free Ruleset**: Automatically blocks SQL injection, cross-site scripting (XSS), and known CVE exploits at the edge.
- **Custom Rate Limiting Rule**:
  - Expression: `(http.request.uri.path contains "/api/")`
  - Action: Block/Challenge if requests exceed 60 req/min per IP.

### 2. Bot Fight Mode & DDoS Protection
- **Unmetered DDoS Mitigation**: Automated L3/L4/L7 volumetric attack protection.
- **Bot Fight Mode**: Enable in Cloudflare Dashboard under `Security > Bots` to challenge automated scrapers and malicious bots before they reach compute servers.

### 3. SSL / TLS Configuration
- **Encryption Mode**: `Full (Strict)` with auto HTTPS rewrites.
- **Minimum TLS Version**: `TLS 1.2` / `TLS 1.3` enabled with 0-RTT connection resumption.
- **HSTS**: `max-age=31536000; includeSubDomains; preload` enabled.

### 4. Cloudflare AI Gateway Integration (Zero-Cost)
- Cloudflare AI Gateway provides free rate limiting, prompt caching, token analytics, and automated failover for Tiny SLM and model endpoints.
- Integration endpoint: `https://gateway.ai.cloudflare.com/v1/{account_id}/{gateway_id}/openai`

---

## 🚀 How to Deploy to Cloudflare Pages (Free Tier)

### Option A: 1-Click Wrangler CLI Deploy
```bash
# 1. Build the production application
npm run build

# 2. Deploy directly with Wrangler
npx wrangler pages deploy dist --project-name procv-community-builder
```

### Option B: Git Push Deploy (Recommended)
1. Push this repository to GitHub.
2. In Cloudflare Dashboard, go to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select your repository and configure:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Build Output Directory**: `dist`
4. Click **Save and Deploy**. Your site will be live instantly on Cloudflare edge servers globally!
