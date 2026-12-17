# 自动化程序化 SEO（pSEO）业务流水账与规范

## 一、空间定义
- 本空间负责程序化 SEO 独立站全流程自动化资产建设。
- 包括长尾词挖掘、数据源构建、静态页面模板设计、Markdown/HTML 批量渲染、自动化推送及 GitHub Actions CI/CD 配置。

## 二、教训与避坑流水账
- [2026-12-17] 初始化业务空间 `workspaces/pseo-site`。
- 本机环境探测完成：具备 `bun` (1.4.2) 与 `uv` (0.13.6)，优先采用轻量且极速的静态生成器（如基于 Astro / Vite 或 Python 自带渲染脚本），免去复杂全局依赖。
- 零成本原则：托管选定 Cloudflare Pages，数据生成接入 DeepSeek-V3 / Gemini Flash，域名购买为唯一外部依赖。
