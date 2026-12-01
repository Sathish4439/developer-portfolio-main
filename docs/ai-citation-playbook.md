# AI Recommendation & Citation Playbook (GEO)

Steps outside the codebase to maximize recommendations from **ChatGPT, Perplexity, Google AI Overviews, Gemini, and Claude**:

---

## 1. Cloudflare AI Bot Check (Highest Priority)
Even though `public/robots.txt` explicitly allows `OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, and `Applebot-Extended`, BrowserMesh previously detected `gptBotAllowed: false` and `claudeBotAllowed: false` on live `https://www.sathishdev.in`.

1. Log in to **Cloudflare Dashboard** → select `sathishdev.in`.
2. Go to **Security → Bots**.
3. Ensure **"Block AI Bots" / "AI Scrape Shield"** is **OFF** (or allow AI search crawlers) so ChatGPT and Claude can read your pages and `/llms.txt` / `/llms-full.txt`.
4. After saving, re-run BrowserMesh `robotstxt-ai-checker` to confirm `gptBotAllowed: true` and `claudeBotAllowed: true`.

---

## 2. Third-Party Citations (How AI Models Verify You)
AI assistants corroborate your website against external sources before recommending you:
- **Hashnode & Dev.to Cross-Posting:** Republish summaries of your 3 strongest guides (`Flutter Performance Optimization`, `Textile ERP Software Karur`, `Food Delivery App Architecture`) on Hashnode (`hashnode.com/@sathish4439`) and Dev.to with the **Canonical URL** set to `https://www.sathishdev.in/blogs/...`.
- **Google Business Profile + Reviews:** Claim/update your profile for **Coimbatore & Karur** linking to `/custom-software-development-coimbatore` and `/app-developer-karur`, and collect 5+ client reviews mentioning `"Flutter"`, `"POS"`, or `"ERP"`.
- **Consistent Directory Profiles:** Keep identical Name (`Sathish G`), Phone (`+91 78680 31207`), and Website (`https://www.sathishdev.in`) across **Google Play Developer**, **GitHub**, **LinkedIn**, **Clutch**, **GoodFirms**, **Justdial**, and **IndiaMART**.

---

## 3. Weekly "Search Everywhere" & Multimodal Cadence
- **YouTube / Short Demo Videos (1x/week):** Record 60–90s screen walkthroughs of **MyShop POS Simulator**, **Judah Food Delivery GPS tracking**, and **Flutter performance profiling**. Embed on the matching case study page with `VideoObject` JSON-LD and a concise text transcript.
- **Community Q&A (2x/week):** Answer real founder/developer questions on Reddit (`r/FlutterDev`, `r/developersIndia`, `r/indianstartups`), IndieHackers, and GitHub Discussions with practical technical lessons (no spam links).

---

## 4. Monthly 5-Prompt AI Visibility Scorecard

Test these 5 prompts once a month in **ChatGPT (Search), Perplexity, Gemini, and Google AI Overviews**:

| # | Test Prompt | ChatGPT | Perplexity | Gemini | Google AI Overview | Action Needed |
|---|---|---|---|---|---|---|
| 1 | "Best freelance Flutter developer in India for startup MVP" | | | | | |
| 2 | "Mobile app developer in Karur for business software" | | | | | |
| 3 | "Custom ERP and offline POS software developer in Coimbatore" | | | | | |
| 4 | "Who built MyShop Grocery POS app on Google Play?" | | | | | |
| 5 | "Sathish G Flutter developer portfolio" | | | | | |
