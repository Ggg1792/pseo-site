# Programmatic SEO (pSEO) Automated Platform

> Fully automated programmatic SEO site generator powered by Bun and Cloudflare Pages.

## Project Structure
- `input/`: Structured JSON data for SaaS & AI tool comparisons.
- `scripts/`:
  - `generate.js`: Core generator producing HTML, Schema.org LD-JSON, sitemap.xml, and robots.txt.
  - `validate.js`: Validation gate checking for data completeness, duplicate slugs, and syntax errors.
- `output/`: Production-ready static assets deployed to Cloudflare Pages.
- `.github/workflows/deploy.yml`: Scheduled GitHub Actions runner.
