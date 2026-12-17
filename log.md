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
- [2026-12-17] 修复根路径无 index.html 导致页面显示空白的问题，建立科技风格主站目录与卡片跳转体系。
- [2026-12-17] 植入 Impact 平台网站所有权核验 Meta 标签，并完成线上 CDN 实时验证。
- [2026-12-17] 成功取得 ElevenLabs（PartnerStack 托管）官方分销资格，绑定真实专属 22% 收益链接：`https://try.elevenlabs.io/5itwcvv3yq8n`，注入对比页面并上线。
- [2026-12-17] 植入 Google Search Console 网站所有权核验 Meta 标签，所有权通过核验，报送 sitemap.xml。
- [2026-12-17] 协助向 Writesonic 提交 20% 商业分销申请，资料符合规范，处于正常排队审核中。
- [2026-12-17] 批量扩充长尾对比池至 50 组完整大盘，并在全站预埋 Google AdSense 响应式广告位与自适应脚本。
- [2026-12-17] 梳理输出交付文件：《资产与监控完整地址清单.md》与《程序化SEO独立站搭建与运营交付报告.md》至 output/ 目录。
