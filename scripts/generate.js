import fs from "fs";
import path from "path";

const DOMAIN = "https://pseo-site-da0.pages.dev";
const WORKSPACE = "D:/桌面/智能体协同工作区/workspaces/pseo-site";
const INPUT_FILE = path.join(WORKSPACE, "input/comparison_data.json");
const OUTPUT_DIR = path.join(WORKSPACE, "output");

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const rawData = fs.readFileSync(INPUT_FILE, "utf-8");
const comparisons = JSON.parse(rawData);

function renderHTML(item) {
  const title = `${item.tool_a.name} vs ${item.tool_b.name}: Complete 2026 Comparison & Review`;
  const desc = `Detailed side-by-side comparison between ${item.tool_a.name} and ${item.tool_b.name}. Compare pricing, features, pros and cons to pick the right tool.`;
  
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": `${item.tool_a.name} vs ${item.tool_b.name}`,
    "description": desc,
    "review": {
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": "4.8",
        "bestRating": "5"
      },
      "author": {
        "@type": "Organization",
        "name": "TechAudit Daily"
      }
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": item.faq.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="impact-site-verification" value="afb46a3c-a4db-44ab-9095-d294827803f1">
  <meta name="google-site-verification" content="NtbPWZ3uMuHwkA5on_-7pvNlZ_BWkjuTHUywdFlfN4Q" />
  <!-- Google AdSense Script Placeholder -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-PENDING_ADSENSE_ID" crossorigin="anonymous"></script>
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${DOMAIN}/${item.slug}.html">
  <script type="application/ld+json">${JSON.stringify(schema)}</script>
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  <style>
    :root {
      --bg: #0f172a;
      --card-bg: #1e293b;
      --text: #f8fafc;
      --text-muted: #94a3b8;
      --accent: #38bdf8;
      --accent-hover: #0284c7;
      --border: #334155;
      --green: #22c55e;
      --red: #ef4444;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      padding: 24px 16px;
    }
    .container { max-width: 860px; margin: 0 auto; }
    header { text-align: center; margin-bottom: 36px; }
    h1 { font-size: 2rem; line-height: 1.3; margin-bottom: 12px; }
    .badge {
      display: inline-block;
      background: rgba(56, 189, 248, 0.15);
      color: var(--accent);
      padding: 4px 12px;
      border-radius: 999px;
      font-size: 0.85rem;
      margin-bottom: 16px;
    }
    .verdict-box {
      background: rgba(56, 189, 248, 0.08);
      border-left: 4px solid var(--accent);
      padding: 16px 20px;
      border-radius: 4px;
      margin-bottom: 32px;
    }
    .table-wrapper { overflow-x: auto; margin-bottom: 32px; }
    table { width: 100%; border-collapse: collapse; background: var(--card-bg); border-radius: 8px; overflow: hidden; }
    th, td { padding: 14px 18px; text-align: left; border-bottom: 1px solid var(--border); }
    th { background: #111827; color: var(--text-muted); font-weight: 600; }
    .btn {
      display: inline-block;
      background: var(--accent);
      color: #0f172a;
      text-decoration: none;
      font-weight: 700;
      padding: 10px 20px;
      border-radius: 6px;
      transition: background 0.2s;
    }
    .btn:hover { background: var(--accent-hover); }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 36px; }
    @media(max-width: 640px) { .grid { grid-template-columns: 1fr; } }
    .card { background: var(--card-bg); padding: 20px; border-radius: 8px; border: 1px solid var(--border); }
    .card h3 { margin-bottom: 12px; border-bottom: 1px solid var(--border); padding-bottom: 8px; }
    ul { list-style: none; }
    li { margin-bottom: 8px; }
    .pro { color: var(--green); }
    .con { color: var(--red); }
    .faq-item { background: var(--card-bg); padding: 18px; border-radius: 6px; margin-bottom: 14px; border: 1px solid var(--border); }
    .faq-q { font-weight: 600; color: var(--accent); margin-bottom: 6px; }
    .ad-banner {
      background: rgba(30, 41, 59, 0.4);
      border: 1px dashed var(--border);
      border-radius: 8px;
      padding: 16px;
      margin: 28px 0;
      text-align: center;
      color: var(--text-muted);
      font-size: 0.8rem;
    }
    footer { text-align: center; color: var(--text-muted); font-size: 0.85rem; margin-top: 48px; border-top: 1px solid var(--border); padding-top: 24px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="ad-banner">
      <!-- Google AdSense Top Responsive Banner Slot -->
      <span>Sponsored Content / Ad Space</span>
    </div>
    <header>
      <span class="badge">Updated for 2026</span>
      <h1>${title}</h1>
      <p style="color: var(--text-muted);">${desc}</p>
    </header>

    <div class="verdict-box">
      <strong>Quick Verdict:</strong> ${item.verdict}
    </div>

    <h2>Head-to-Head Comparison</h2>
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Feature</th>
            <th>${item.tool_a.name}</th>
            <th>${item.tool_b.name}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Category</td>
            <td>${item.tool_a.category}</td>
            <td>${item.tool_b.category}</td>
          </tr>
          <tr>
            <td>Starting Price</td>
            <td><strong>${item.tool_a.pricing}</strong></td>
            <td><strong>${item.tool_b.pricing}</strong></td>
          </tr>
          <tr>
            <td>Free Trial / Tier</td>
            <td>${item.tool_a.free_trial}</td>
            <td>${item.tool_b.free_trial}</td>
          </tr>
          <tr>
            <td>Community Rating</td>
            <td>${item.tool_a.rating}</td>
            <td>${item.tool_b.rating}</td>
          </tr>
          <tr>
            <td>Best For</td>
            <td>${item.tool_a.best_for}</td>
            <td>${item.tool_b.best_for}</td>
          </tr>
          <tr>
            <td>Action</td>
            <td><a class="btn" href="${item.tool_a.affiliate_url}" target="_blank" rel="nofollow noopener">Try ${item.tool_a.name}</a></td>
            <td><a class="btn" href="${item.tool_b.affiliate_url}" target="_blank" rel="nofollow noopener">Try ${item.tool_b.name}</a></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="grid">
      <div class="card">
        <h3>${item.tool_a.name} Breakdown</h3>
        <p style="margin-bottom: 12px; font-size: 0.95rem;"><strong>Strengths:</strong></p>
        <ul>
          ${item.tool_a.pros.map(p => `<li><span class="pro">✔</span> ${p}</li>`).join("\n          ")}
        </ul>
        <p style="margin-top: 16px; margin-bottom: 12px; font-size: 0.95rem;"><strong>Drawbacks:</strong></p>
        <ul>
          ${item.tool_a.cons.map(c => `<li><span class="con">✖</span> ${c}</li>`).join("\n          ")}
        </ul>
      </div>

      <div class="card">
        <h3>${item.tool_b.name} Breakdown</h3>
        <p style="margin-bottom: 12px; font-size: 0.95rem;"><strong>Strengths:</strong></p>
        <ul>
          ${item.tool_b.pros.map(p => `<li><span class="pro">✔</span> ${p}</li>`).join("\n          ")}
        </ul>
        <p style="margin-top: 16px; margin-bottom: 12px; font-size: 0.95rem;"><strong>Drawbacks:</strong></p>
        <ul>
          ${item.tool_b.cons.map(c => `<li><span class="con">✖</span> ${c}</li>`).join("\n          ")}
        </ul>
      </div>
    </div>

    <h2>Frequently Asked Questions</h2>
    <div style="margin-top: 18px;">
      ${item.faq.map(f => `
      <div class="faq-item">
        <div class="faq-q">${f.q}</div>
        <div class="faq-a">${f.a}</div>
      </div>`).join("")}
    </div>

    <footer>
      <p>© 2026 TechAudit Daily. Unbiased reviews and software breakdowns. Affiliate disclosure: links may earn us a commission.</p>
    </footer>
  </div>
</body>
</html>`;
}

// Generate pages
const generatedSlugs = [];
for (const item of comparisons) {
  const html = renderHTML(item);
  const outPath = path.join(OUTPUT_DIR, `${item.slug}.html`);
  fs.writeFileSync(outPath, html, "utf-8");
  generatedSlugs.push(item.slug);
  console.log(`Generated: ${item.slug}.html`);
}

// Generate index.html (Homepage directory)
function renderIndexHTML(items) {
  const title = "TechAudit Daily - 2026 AI & Developer Tools Head-to-Head Comparisons";
  const desc = "Comprehensive software comparisons, pricing breakdowns, and feature reviews. Helping developers and teams pick the right tool.";
  
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="impact-site-verification" value="afb46a3c-a4db-44ab-9095-d294827803f1">
  <meta name="google-site-verification" content="NtbPWZ3uMuHwkA5on_-7pvNlZ_BWkjuTHUywdFlfN4Q" />
  <!-- Google AdSense Script Placeholder -->
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-PENDING_ADSENSE_ID" crossorigin="anonymous"></script>
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${DOMAIN}/">
  <style>
    :root {
      --bg: #0f172a;
      --card-bg: #1e293b;
      --text: #f8fafc;
      --text-muted: #94a3b8;
      --accent: #38bdf8;
      --border: #334155;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.6;
      padding: 32px 16px;
    }
    .container { max-width: 860px; margin: 0 auto; }
    header { text-align: center; margin-bottom: 40px; }
    h1 { font-size: 2.2rem; margin-bottom: 12px; }
    .subtitle { color: var(--text-muted); font-size: 1.05rem; }
    .grid { display: grid; grid-template-columns: 1fr; gap: 16px; margin-top: 24px; }
    .card {
      background: var(--card-bg);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 20px;
      text-decoration: none;
      color: inherit;
      transition: border-color 0.2s, transform 0.2s;
      display: block;
    }
    .card:hover {
      border-color: var(--accent);
      transform: translateY(-2px);
    }
    .card h2 { font-size: 1.3rem; margin-bottom: 8px; color: var(--accent); }
    .card p { color: var(--text-muted); font-size: 0.95rem; }
    footer { text-align: center; color: var(--text-muted); font-size: 0.85rem; margin-top: 60px; border-top: 1px solid var(--border); padding-top: 24px; }
  </style>
</head>
<body>
  <div class="container">
    <header>
      <h1>TechAudit Daily</h1>
      <p class="subtitle">${desc}</p>
    </header>

    <div class="grid">
      ${items.map(item => `
      <a class="card" href="/${item.slug}.html">
        <h2>${item.tool_a.name} vs ${item.tool_b.name}</h2>
        <p>${item.verdict}</p>
      </a>`).join("")}
    </div>

    <footer>
      <p>© 2026 TechAudit Daily. Unbiased reviews and software breakdowns. Affiliate disclosure: links may earn us a commission.</p>
    </footer>
  </div>
</body>
</html>`;
}

// Write index.html
fs.writeFileSync(path.join(OUTPUT_DIR, "index.html"), renderIndexHTML(comparisons), "utf-8");
console.log("Generated: index.html");

// Generate sitemap.xml
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${generatedSlugs.map(slug => `  <url>
    <loc>${DOMAIN}/${slug}.html</loc>
    <lastmod>${new Date().toISOString().split("T")[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join("\n")}
</urlset>`;

fs.writeFileSync(path.join(OUTPUT_DIR, "sitemap.xml"), sitemap, "utf-8");
console.log("Generated: sitemap.xml");

// Generate robots.txt
const robots = `User-agent: *
Allow: /
Sitemap: ${DOMAIN}/sitemap.xml
`;
fs.writeFileSync(path.join(OUTPUT_DIR, "robots.txt"), robots, "utf-8");
console.log("Generated: robots.txt");
