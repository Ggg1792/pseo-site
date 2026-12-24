import fs from "fs";
import path from "path";
import { fileURLToPath } from 'node:url';
import { VOICE_SLUG, hasEditorialGuide } from './editorial.js';

const WORKSPACE = fileURLToPath(new URL('../', import.meta.url));
const DOMAIN = 'https://pseo-site-da0.pages.dev';
const INPUT_FILE = path.join(WORKSPACE, "input/comparison_data.json");
const OUTPUT_DIR = path.join(WORKSPACE, "output");

let hasError = false;

function error(msg) {
  console.error(`[VALIDATION ERROR] ${msg}`);
  hasError = true;
}

function success(msg) {
  console.log(`[PASS] ${msg}`);
}

// 1. 校验输入数据完整性与字段
if (!fs.existsSync(INPUT_FILE)) {
  error(`Input file not found: ${INPUT_FILE}`);
  process.exit(1);
}

const raw = fs.readFileSync(INPUT_FILE, "utf-8");
let data;
try {
  data = JSON.parse(raw);
  success("JSON syntax valid.");
} catch (e) {
  error(`Malformed JSON: ${e.message}`);
  process.exit(1);
}

const requiredFields = ["slug", "tool_a", "tool_b", "verdict", "faq"];
const toolFields = ["name", "category", "pricing", "free_trial", "rating", "best_for", "pros", "cons", "affiliate_url"];
const slugs = new Set();

data.forEach((item, index) => {
  requiredFields.forEach(f => {
    if (!item[f]) error(`Item #${index} missing field '${f}'`);
  });

  if (slugs.has(item.slug)) {
    error(`Duplicate slug detected: '${item.slug}' at index ${index}`);
  }
  slugs.add(item.slug);

  [item.tool_a, item.tool_b].forEach((tool, tIdx) => {
    const label = tIdx === 0 ? "tool_a" : "tool_b";
    toolFields.forEach(tf => {
      if (!tool[tf]) error(`Item '${item.slug}' missing ${label}.${tf}`);
    });
    if (!Array.isArray(tool.pros) || tool.pros.length === 0) {
      error(`Item '${item.slug}' ${label}.pros must be a non-empty array`);
    }
    if (!Array.isArray(tool.cons) || tool.cons.length === 0) {
      error(`Item '${item.slug}' ${label}.cons must be a non-empty array`);
    }
  });

  if (!Array.isArray(item.faq) || item.faq.length === 0) {
    error(`Item '${item.slug}' must contain at least one FAQ item`);
  }
});

// 2. 校验产物与 Schema 完整性
data.forEach(item => {
  const htmlPath = path.join(OUTPUT_DIR, `${item.slug}.html`);
  if (!fs.existsSync(htmlPath)) {
    error(`Output HTML missing: ${htmlPath}`);
    return;
  }
  const content = fs.readFileSync(htmlPath, "utf-8");
  if (!content.includes(`<link rel="canonical" href="${DOMAIN}/${item.slug}">`)) {
    error(`Canonical URL mismatch in ${item.slug}.html`);
  }
  if (item.slug === VOICE_SLUG) {
    if (!content.includes('rel="sponsored nofollow noopener"') || !content.includes(item.tool_a.affiliate_url) || !content.includes('Affiliate disclosure:') || !content.includes('Historical comparison') || content.includes('PENDING_ADSENSE_ID')) error('Voice migration page validation failed');
  } else if (hasEditorialGuide(item.slug)) {
    if (!content.includes('Run the same pilot in both tools') || !content.includes('Vendor sources checked') || /your_affiliate_id|PENDING_ADSENSE_ID|Community Rating|reviewRating/.test(content)) error(`Editorial guide validation failed: ${item.slug}`);
  } else if (!content.includes('application/ld+json') || !content.includes(item.tool_a.name) || !content.includes(item.tool_b.name)) {
    error(`Tool names missing in rendered HTML: ${item.slug}.html`);
  }
});

// 3. 校验 sitemap 与 robots.txt
const sitemapPath = path.join(OUTPUT_DIR, "sitemap.xml");
const robotsPath = path.join(OUTPUT_DIR, "robots.txt");

if (!fs.existsSync(sitemapPath)) error("sitemap.xml missing");
else {
  const actual = [...fs.readFileSync(sitemapPath, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  const expected = new Set([`${DOMAIN}/`, ...data.map(item=>`${DOMAIN}/${item.slug}`)]);
  if (actual.length !== expected.size || new Set(actual).size !== expected.size || actual.some(u=>!expected.has(u))) error('Sitemap routes do not match the canonical pages');
}
if (!fs.existsSync(robotsPath)) error("robots.txt missing");
const home = fs.readFileSync(path.join(OUTPUT_DIR,'index.html'),'utf8');
if (!home.includes(`<link rel="canonical" href="${DOMAIN}/">`) || data.some(item=>!home.includes(`href="/${item.slug}"`)) || !home.includes('google-site-verification') || home.includes('PENDING_ADSENSE_ID')) error('Homepage validation failed');

if (hasError) {
  console.error("\n❌ Validation failed. Please fix the above errors.");
  process.exit(1);
} else {
  console.log(`\n✅ All checks passed! ${data.length} items verified without errors.`);
}
