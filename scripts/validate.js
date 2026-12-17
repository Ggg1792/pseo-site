import fs from "fs";
import path from "path";

const WORKSPACE = "D:/桌面/智能体协同工作区/workspaces/pseo-site";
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
  if (!content.includes('application/ld+json')) {
    error(`Schema markup missing in ${item.slug}.html`);
  }
  if (!content.includes(item.tool_a.name) || !content.includes(item.tool_b.name)) {
    error(`Tool names missing in rendered HTML: ${item.slug}.html`);
  }
});

// 3. 校验 sitemap 与 robots.txt
const sitemapPath = path.join(OUTPUT_DIR, "sitemap.xml");
const robotsPath = path.join(OUTPUT_DIR, "robots.txt");

if (!fs.existsSync(sitemapPath)) error("sitemap.xml missing");
if (!fs.existsSync(robotsPath)) error("robots.txt missing");

if (hasError) {
  console.error("\n❌ Validation failed. Please fix the above errors.");
  process.exit(1);
} else {
  console.log(`\n✅ All checks passed! ${data.length} items verified without errors.`);
}
