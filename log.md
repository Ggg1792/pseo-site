# 自动化程序化 SEO（pSEO）业务流水账与规范

## 一、空间定义
- 本空间负责程序化 SEO 独立站全流程自动化资产建设。
- 包括长尾词挖掘、数据源构建、静态页面模板设计、Markdown/HTML 批量渲染、自动化推送及 GitHub Actions CI/CD 配置。

## 二、教训与避坑流水账
- [2026-12-17] 初始化业务空间 `workspaces/pseo-site`。
- 本机环境探测完成：具备 `bun` (1.4.2) 与 `uv` (0.13.6)，选用轻量极速的静态生成流水线。
- 零成本原则：托管选定 Cloudflare Pages，数据生成接入 DeepSeek-V3 / Gemini Flash，域名购买为唯一外部依赖。
- [2026-12-17] 自动化创建远端仓库成功：`https://github.com/Ggg1792/pseo-site`。
- 本地代码已全量推送至 `main` 分支；敏感 Token 已在本地 Git 远程路径中清除脱敏。
