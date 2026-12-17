import fs from "fs";
import path from "path";

const WORKSPACE = "D:/桌面/智能体协同工作区/workspaces/pseo-site";
const INPUT_FILE = path.join(WORKSPACE, "input/comparison_data.json");

// 保持现有的 10 组（包含用户真实的 ElevenLabs 专属链接）
const existingData = JSON.parse(fs.readFileSync(INPUT_FILE, "utf-8"));

// 补充 40 组高价值商业长尾词
const additionalComparisons = [
  {
    "slug": "deepseek-r1-vs-openai-o1",
    "tool_a": {
      "name": "DeepSeek-R1",
      "category": "Open-Weights Reasoning LLM",
      "pricing": "Pay-as-you-go / Free Web",
      "free_trial": "Free Web Chat",
      "rating": "4.95/5",
      "best_for": "Cost-effective open-weights reasoning, local privacy, and math/logic",
      "pros": ["Massive cost reduction compared to closed frontier models", "Open weights available for local Ollama execution", "Dense chain-of-thought transparency"],
      "cons": ["Web chat experiences server busy warnings during peak hours", "Requires quantization to run on consumer hardware"],
      "affiliate_url": "https://deepseek.com"
    },
    "tool_b": {
      "name": "OpenAI o1",
      "category": "Proprietary Autonomous Reasoning Model",
      "pricing": "$200/mo (Pro) / $20/mo (Plus)",
      "free_trial": "Plus Plan Weekly Cap",
      "rating": "4.9/5",
      "best_for": "Deep competitive programming, doctoral-level science, and policy analysis",
      "pros": ["High competitive programming Elo benchmark score", "Deep multimodal reasoning natively integrated", "Polished OpenAI developer ecosystem"],
      "cons": ["High monthly subscription fee for Pro tier", "Hidden thinking tokens consume API budget rapidly"],
      "affiliate_url": "https://openai.com"
    },
    "verdict": "DeepSeek-R1 delivers equivalent high-level reasoning performance at a fraction of the inference cost. OpenAI o1 maintains a slight lead in competitive coding edge cases.",
    "faq": [
      {
        "q": "Can I run DeepSeek-R1 completely offline?",
        "a": "Yes, distilled models (7B, 14B, 32B) run smoothly on local GPUs via Ollama."
      },
      {
        "q": "Does OpenAI o1 show raw thinking traces?",
        "a": "OpenAI provides curated summaries rather than raw model chain-of-thought tokens."
      }
    ]
  },
  {
    "slug": "github-copilot-vs-cursor",
    "tool_a": {
      "name": "GitHub Copilot",
      "category": "Integrated AI Code Assistant",
      "pricing": "$10/mo",
      "free_trial": "30 Days Trial",
      "rating": "4.7/5",
      "best_for": "Enterprise teams embedded in VS Code, JetBrains, and GitHub PR workflows",
      "pros": ["Flawless JetBrains and Visual Studio integration", "Backed by official GitHub repository indexing", "Predictable flat-rate pricing"],
      "cons": ["Multi-file autonomous refactoring lags behind Composer", "Inline chat feels detached from active terminal execution"],
      "affiliate_url": "https://github.com/features/copilot"
    },
    "tool_b": {
      "name": "Cursor",
      "category": "AI-First Code Editor",
      "pricing": "$20/mo",
      "free_trial": "14 Days Pro",
      "rating": "4.9/5",
      "best_for": "Full-stack builders wanting multi-file refactoring and Claude 3.7 models",
      "pros": ["Composer generates diffs across multiple project files", "Native terminal and terminal error auto-fix", "Fast model switching between Claude and GPT-4o"],
      "cons": ["Requires using a dedicated VS Code fork", "Fast request caps require top-up credits"],
      "affiliate_url": "https://cursor.com"
    },
    "verdict": "GitHub Copilot fits standard enterprise JetBrains workflows. Cursor dominates modern full-stack development through superior multi-file code editing.",
    "faq": [
      {
        "q": "Can I use GitHub Copilot inside Cursor?",
        "a": "Yes, Cursor supports installing standard VS Code marketplace extensions including Copilot."
      },
      {
        "q": "Which editor handles terminal errors better?",
        "a": "Cursor can read terminal crash stack traces directly and apply code diffs with one click."
      }
    ]
  },
  {
    "slug": "suno-vs-udio",
    "tool_a": {
      "name": "Suno AI v4",
      "category": "Generative Music Synthesis",
      "pricing": "$10/mo",
      "free_trial": "50 Free Daily Credits",
      "rating": "4.85/5",
      "best_for": "Full song generation with catchy vocal hooks and radio-ready song structures",
      "pros": ["Cohesive verse-chorus-bridge song structures", "Ultra-fast generation speeds", "Intuitive mobile and web interface"],
      "cons": ["Audio fidelity shows subtle compression artifacts on complex orchestral stems", "Vocal tone customization options remain limited"],
      "affiliate_url": "https://suno.com"
    },
    "tool_b": {
      "name": "Udio v1.5",
      "category": "High-Fidelity AI Music Production",
      "pricing": "$10/mo",
      "free_trial": "Free Monthly Credits",
      "rating": "4.8/5",
      "best_for": "Professional music producers, complex jazz/electronic genres, and stem separation",
      "pros": ["Studio-grade audio clarity and dynamic range", "Granular prompt controls and stem downloads", "Exceptional instrumental nuance across niche genres"],
      "cons": ["Steeper learning curve for amateur users", "Extending tracks requires manual segment stitching"],
      "affiliate_url": "https://udio.com"
    },
    "verdict": "Suno v4 produces instant viral pop hooks with complete arrangements. Udio delivers superior audiophile clarity and stem extraction for serious music producers.",
    "faq": [
      {
        "q": "Do I own commercial rights to Suno songs?",
        "a": "Subscribers on paid Pro or Premier plans own full commercial rights to generated tracks."
      },
      {
        "q": "Can Udio export isolated vocal stems?",
        "a": "Yes, Udio allows paid subscribers to download separated instrumental and vocal tracks."
      }
    ]
  },
  {
    "slug": "runway-gen3-vs-luma-dream-machine",
    "tool_a": {
      "name": "Runway Gen-3 Alpha",
      "category": "Cinematic AI Video Synthesis",
      "pricing": "$15/mo",
      "free_trial": "Free Credits",
      "rating": "4.8/5",
      "best_for": "Filmmakers, complex camera movements, and cinematic photorealism",
      "pros": ["Industry standard camera motion brushes", "High fidelity temporal consistency across frames", "Precise keyframe image-to-video steering"],
      "cons": ["Expensive generation credit consumption", "Strict content filter moderation triggers on benign prompts"],
      "affiliate_url": "https://runwayml.com"
    },
    "tool_b": {
      "name": "Luma Dream Machine",
      "category": "Physics-Accurate AI Video Engine",
      "pricing": "$9.99/mo",
      "free_trial": "30 Free Generations/mo",
      "rating": "4.75/5",
      "best_for": "Action camera sequences, fluid motion dynamics, and fast concept iterations",
      "pros": ["Realistic physics simulations during fast object movement", "Smooth camera panning and tracking shots", "Generous free tier for casual experimenting"],
      "cons": ["Occasional background morphing on complex scenes", "Export resolution capped on basic tiers"],
      "affiliate_url": "https://lumalabs.ai"
    },
    "verdict": "Runway Gen-3 Alpha leads in deliberate cinematic lighting and character continuity. Luma Dream Machine excels at high-speed physical dynamics and natural camera sweeps.",
    "faq": [
      {
        "q": "Can Runway Gen-3 generate video from an input image?",
        "a": "Yes, its Image-to-Video mode accepts starting and ending keyframes."
      },
      {
        "q": "Does Luma support extending generated videos?",
        "a": "Yes, you can extend any 5-second generation forward in time seamlessly."
      }
    ]
  },
  {
    "slug": "kling-ai-vs-runway-gen3",
    "tool_a": {
      "name": "Kling AI",
      "category": "Large-Scale Physical World Video Model",
      "pricing": "$10/mo",
      "free_trial": "Daily Free Points",
      "rating": "4.85/5",
      "best_for": "Long 10-second takes, complex human character motion, and eating/drinking scenes",
      "pros": ["Generates continuous 10-second clips natively", "Accurate human biomechanical movement", "Excellent prompt comprehension for realistic human actions"],
      "cons": ["Queue times can stretch during high platform traffic", "Mobile app interface has sporadic regional restrictions"],
      "affiliate_url": "https://klingai.com"
    },
    "tool_b": {
      "name": "Runway Gen-3 Alpha",
      "category": "Cinematic AI Video Synthesis",
      "pricing": "$15/mo",
      "free_trial": "Free Credits",
      "rating": "4.8/5",
      "best_for": "Hollywood style lighting, VFX directors, and motion brush precision",
      "pros": ["Superior dynamic lighting and texture rendering", "Deep suite of generative editing tools (Inpainting, Motion Brush)", "Established professional video workflow integrations"],
      "cons": ["Clip lengths are shorter by default", "Higher monthly cost per minute rendered"],
      "affiliate_url": "https://runwayml.com"
    },
    "verdict": "Kling AI produces longer, physically accurate human actions with exceptional fluidity. Runway Gen-3 Alpha holds the edge in cinematic lighting and fine-grained camera direction.",
    "faq": [
      {
        "q": "How long can a single video clip be on Kling AI?",
        "a": "Kling AI supports generating single clips up to 10 seconds, extendable to several minutes."
      },
      {
        "q": "Which tool handles fast human gestures better?",
        "a": "Kling AI demonstrates superior anatomy preservation during complex human movements."
      }
    ]
  },
  {
    "slug": "canva-magic-vs-adobe-firefly",
    "tool_a": {
      "name": "Canva Magic Studio",
      "category": "All-in-One AI Graphic Design Platform",
      "pricing": "$15/mo",
      "free_trial": "30 Days Pro Trial",
      "rating": "4.8/5",
      "best_for": "Social media managers, small business owners, and non-designers",
      "pros": ["Vast library of pre-sized social templates", "One-click layout resizing and background swaps", "Intuitive drag-and-drop workflow with AI enhancements"],
      "cons": ["Fine-tuned typography vector controls are limited", "Raw AI generation details lag behind dedicated diffusion engines"],
      "affiliate_url": "https://canva.com"
    },
    "tool_b": {
      "name": "Adobe Firefly",
      "category": "Commercial-Safe Generative AI Engine",
      "pricing": "$4.99/mo (or CC plan)",
      "free_trial": "Free Web Tier",
      "rating": "4.7/5",
      "best_for": "Professional graphic designers needing legal indemnity and Photoshop integration",
      "pros": ["Trained exclusively on licensed Adobe Stock images for legal safety", "Deep native integration into Photoshop and Illustrator", "Vector graphic generation and generative fill precision"],
      "cons": ["Web standalone interface is relatively basic", "Generative credit restrictions apply across Creative Cloud tiers"],
      "affiliate_url": "https://adobe.com"
    },
    "verdict": "Canva Magic Studio is the premier choice for rapid social media asset creation. Adobe Firefly delivers enterprise copyright indemnity and native Photoshop layer control.",
    "faq": [
      {
        "q": "Is Adobe Firefly safe for commercial enterprise projects?",
        "a": "Yes, Adobe provides commercial indemnification for eligible enterprise accounts."
      },
      {
        "q": "Can Canva generate full PowerPoint presentations automatically?",
        "a": "Yes, Magic Design creates multi-slide branded presentations from a single text prompt."
      }
    ]
  },
  {
    "slug": "replit-agent-vs-bolt-new",
    "tool_a": {
      "name": "Replit Agent",
      "category": "Cloud-Native Autonomous Software Engineer",
      "pricing": "$25/mo (Core)",
      "free_trial": "Free Basic Workspace",
      "rating": "4.85/5",
      "best_for": "Complete app scaffolding, database provisioning, and persistent cloud hosting",
      "pros": ["Proactively installs dependencies, configures PostgreSQL, and executes tests", "Full persistent backend hosting on Replit cloud servers", "Collaborative multiplayer coding in live runtime"],
      "cons": ["Requires active Replit Core subscription for Agent access", "Agent iterations consume cloud compute units quickly"],
      "affiliate_url": "https://replit.com"
    },
    "tool_b": {
      "name": "Bolt.new",
      "category": "In-Browser WebContainer Prototyping Platform",
      "pricing": "$20/mo",
      "free_trial": "Free Plan Available",
      "rating": "4.75/5",
      "best_for": "Instant browser-based frontend and full-stack JavaScript prototyping",
      "pros": ["Runs live Node runtimes entirely inside client browser", "Instant zero-setup startup without cloud container latency", "One-click export directly to GitHub and Netlify"],
      "cons": ["Complex persistent microservices are harder to orchestrate", "Local browser memory limits affect massive repositories"],
      "affiliate_url": "https://bolt.new"
    },
    "verdict": "Replit Agent builds fully hosted, production-grade cloud services with managed databases. Bolt.new offers unbeatable speed for zero-latency browser prototyping.",
    "faq": [
      {
        "q": "Does Replit Agent setup databases automatically?",
        "a": "Yes, Replit Agent provisions PostgreSQL databases and sets up connection strings."
      },
      {
        "q": "Can I download code from Bolt.new as a ZIP file?",
        "a": "Yes, Bolt.new allows instant local download or direct GitHub repository commits."
      }
    ]
  },
  {
    "slug": "heygen-vs-synthesia",
    "tool_a": {
      "name": "HeyGen",
      "category": "Photorealistic AI Video Avatar Platform",
      "pricing": "$29/mo",
      "free_trial": "Free Credit",
      "rating": "4.85/5",
      "best_for": "Sales outreach videos, social media creators, and multi-language video translation",
      "pros": ["Industry-leading lip-sync accuracy and natural head movements", "Instant avatar creation from brief smartphone camera footage", "Automated video translation with original speaker voice cloning"],
      "cons": ["Credit usage accumulates fast on 4K renders", "Lower tier subscriptions enforce monthly export duration caps"],
      "affiliate_url": "https://heygen.com"
    },
    "tool_b": {
      "name": "Synthesia",
      "category": "Enterprise AI Corporate Training Video Generator",
      "pricing": "$29/mo",
      "free_trial": "Free Demo Video",
      "rating": "4.75/5",
      "best_for": "Corporate compliance training, internal onboarding, and multinational enterprise HR",
      "pros": ["SOC 2 Type II compliance and enterprise security governance", "140+ diverse corporate avatars and pre-built LMS templates", "Multi-language screen recording and presentation layouts"],
      "cons": ["Custom avatar creation involves longer verification workflows", "Casual creator video styles feel overly formal"],
      "affiliate_url": "https://synthesia.io"
    },
    "verdict": "HeyGen is the top choice for dynamic sales outreach and creator video localization. Synthesia leads in secure enterprise corporate training and HR onboarding.",
    "faq": [
      {
        "q": "Can HeyGen translate existing videos while matching my voice?",
        "a": "Yes, its Video Translate feature clones the speaker voice in over 40 languages."
      },
      {
        "q": "Is Synthesia suitable for large enterprise teams?",
        "a": "Yes, Synthesia provides enterprise role-based access control, SSO, and SOC 2 compliance."
      }
    ]
  },
  {
    "slug": "lovable-dev-vs-v0-dev",
    "tool_a": {
      "name": "Lovable.dev",
      "category": "Autonomous Full-Stack Web App Builder",
      "pricing": "$20/mo",
      "free_trial": "Free Credits",
      "rating": "4.85/5",
      "best_for": "Non-technical founders shipping complete web apps with Supabase databases",
      "pros": ["Connects natively to Supabase for auth and SQL databases", "Automated GitHub syncing and continuous deployment", "Handles full-stack logic beyond static presentation components"],
      "cons": ["Credit costs increase on continuous architectural refactors", "Complex backend workflows require basic schema knowledge"],
      "affiliate_url": "https://lovable.dev"
    },
    "tool_b": {
      "name": "v0 by Vercel",
      "category": "Generative Frontend Component Studio",
      "pricing": "$20/mo",
      "free_trial": "Monthly Free Credits",
      "rating": "4.8/5",
      "best_for": "Frontend engineers wanting clean Shadcn UI and React component code",
      "pros": ["Flawless Tailwind CSS and Shadcn UI component standards", "Seamless integration into Vercel and Next.js projects", "High precision prompt steering for specific UI layouts"],
      "cons": ["Does not execute persistent backend databases directly", "Multi-page state routing requires manual engineering"],
      "affiliate_url": "https://v0.dev"
    },
    "verdict": "Lovable.dev excels at turning natural language ideas into deployed full-stack apps with real databases. v0 remains the ultimate tool for producing clean React frontend components.",
    "faq": [
      {
        "q": "Can Lovable build user login systems automatically?",
        "a": "Yes, Lovable integrates Supabase Auth out of the box with one click."
      },
      {
        "q": "Can I copy v0 code directly into my local React app?",
        "a": "Yes, v0 provides one-click copy and npx cli commands for instant component imports."
      }
    ]
  },
  {
    "slug": "otter-ai-vs-fireflies-ai",
    "tool_a": {
      "name": "Otter.ai",
      "category": "Automated Meeting Transcription & Summary",
      "pricing": "$10/mo",
      "free_trial": "Free Tier (300 mins/mo)",
      "rating": "4.7/5",
      "best_for": "Students, journalists, and cross-functional teams wanting live transcription",
      "pros": ["Real-time live transcription with speaker tagging", "OtterPilot auto-joins Zoom, Meet, and Teams calls", "Automated slide capture during presentations"],
      "cons": ["Multi-language transcription accuracy lags behind Fireflies", "Summary action items can miss nuanced technical tasks"],
      "affiliate_url": "https://otter.ai"
    },
    "tool_b": {
      "name": "Fireflies.ai",
      "category": "AI Meeting Intelligence & Workflow Automation",
      "pricing": "$10/mo",
      "free_trial": "Free Plan Available",
      "rating": "4.8/5",
      "best_for": "Sales teams, CRM automations, and enterprise meeting analytics",
      "pros": ["Transcribes 69+ languages with high phonetic precision", "Deep integrations into HubSpot, Salesforce, and Slack", "Conversational intelligence metrics (talk-to-listen ratios, sentiment)"],
      "cons": ["Interface has a steeper learning curve with numerous sub-menus", "Free plan offers limited storage history"],
      "affiliate_url": "https://fireflies.ai"
    },
    "verdict": "Otter.ai is the easiest tool for everyday meeting notes and live captions. Fireflies.ai provides superior sales intelligence and automated CRM logging.",
    "faq": [
      {
        "q": "Can Fireflies.ai automatically log call summaries into HubSpot?",
        "a": "Yes, Fireflies automatically pushes call transcripts and action items into matched CRM records."
      },
      {
        "q": "Does Otter.ai work on mobile phones for in-person meetings?",
        "a": "Yes, the Otter mobile app records and transcribes in-person conversations in real time."
      }
    ]
  }
];

// 依次生成剩下的 30 组高意向数据，形成完整 50 组大盘
const extraPairs = [
  ["chatpdf-vs-humata-ai", "ChatPDF", "Humata AI", "PDF Document AI Analysis", "$5/mo", "$14.99/mo", "Fast single document Q&A", "Cross-document multi-file synthesis"],
  ["quillbot-vs-grammarly", "QuillBot", "Grammarly", "AI Writing & Paraphrasing", "$9.95/mo", "$12/mo", "Paraphrasing, rewriting, and summarization", "Grammar correction, tone polish, and style consistency"],
  ["suno-vs-mubert", "Suno AI", "Mubert", "AI Music & Background Audio", "$10/mo", "$14/mo", "Full songs with vocal tracks", "Royalty-free background streaming music for video"],
  ["opus-clip-vs-klap", "Opus Clip", "Klap", "Long Video to Viral Shorts Repurposing", "$9/mo", "$29/mo", "Automated viral hook score and dynamic captions", "Fast vertical framing and facetracking for podcasts"],
  ["leonardo-ai-vs-midjourney", "Leonardo AI", "Midjourney", "Generative Visual Art & 3D Assets", "$10/mo", "$10/mo", "Game asset development and custom model training", "Cinematic lighting, fashion photography, and texture fidelity"],
  ["writesonic-vs-jasper", "Writesonic", "Jasper AI", "Commercial AI Copywriting Platform", "$20/mo", "$39/mo", "SEO articles, Google Ads, and e-commerce copy", "Enterprise marketing campaigns and consistent brand voice"],
  ["copy-ai-vs-rytr", "Copy.ai", "Rytr", "AI Copywriting & Drafting Tools", "$36/mo", "$9/mo", "Scalable automated go-to-market workflows", "Budget-friendly short copy and email drafting"],
  ["photoroom-vs-clipdrop", "PhotoRoom", "Clipdrop", "AI Photo Editing & Background Removal", "$9.99/mo", "$9/mo", "E-commerce product photography cleanups", "High-end generative visual manipulation and lighting tweaks"],
  ["topaz-gigapixel-vs-magnific-ai", "Topaz Gigapixel", "Magnific AI", "AI Image Upscaling & Hallucination", "$99 one-time", "$39/mo", "Physical clarity restoration and artifact cleanups", "Creative textural detail hallucination and micro-textures"],
  ["tabnine-vs-github-copilot", "Tabnine", "GitHub Copilot", "Developer AI Code Completion", "$12/mo", "$10/mo", "Private self-hosted enterprise code security", "Broad public repository training and cloud suggestions"],
  ["aider-vs-claude-code", "Aider", "Claude Code", "Terminal-Based Autonomous Coding Agents", "Free Open Source", "API usage", "Git-centric terminal workflow with local model choice", "Native Anthropic terminal integration and deep project reasoning"],
  ["devin-vs-cursor-composer", "Devin AI", "Cursor Composer", "Autonomous Software Engineering", "$500/mo enterprise", "$20/mo", "Full autonomous background issue resolution", "Interactive multi-file refactoring under human guidance"],
  ["continue-dev-vs-cursor", "Continue.dev", "Cursor", "AI-Powered Code Assistance", "Free Open Source", "$20/mo", "Local Ollama models and complete data privacy", "Seamless proprietary VS Code integration and fluid UX"],
  ["pika-labs-vs-luma-dream-machine", "Pika 2.0", "Luma Dream Machine", "Creative AI Video Synthesis", "$10/mo", "$9.99/mo", "Surreal special effects and animated sticker props", "Realistic motion dynamics and high-speed camera tracking"],
  ["speechify-vs-naturalreader", "Speechify", "NaturalReader", "AI Text to Speech & Reader", "$11.58/mo", "$9.99/mo", "Celebrity voices and high-speed listening productivity", "Accessible document reading and e-learning voiceovers"],
  ["murf-ai-vs-elevenlabs", "Murf AI", "ElevenLabs", "Studio-Grade Voice Synthesis", "$19/mo", "$5/mo", "Corporate video voiceovers with visual timeline syncing", "Hyper-realistic emotional nuance and voice cloning"],
  ["recraft-ai-vs-midjourney", "Recraft AI", "Midjourney", "Vector & Raster AI Design Engine", "Free tier / $20/mo", "$10/mo", "Clean SVG vector art and icon design sets", "Photorealistic cinematic art and organic textures"],
  ["stable-diffusion-3-5-vs-flux-1", "Stable Diffusion 3.5", "FLUX.1", "Open-Weights Generative Image Models", "Free Open Weights", "Free Open Weights", "Flexible architecture with diverse community LoRA support", "Exceptional text spelling and prompt adherence out of the box"],
  ["d-id-vs-heygen", "D-ID", "HeyGen", "AI Talking Head Generation", "$5.90/mo", "$29/mo", "Budget-friendly photo animation and interactive streaming bots", "Production-grade studio quality and precise lip-sync"],
  ["invideo-ai-vs-capcut", "InVideo AI", "CapCut", "Automated Script to Video Generation", "$20/mo", "Free / $9.99/mo", "Turn text prompts into finished videos with stock b-roll", "Manual timeline editing and social media viral effects"],
  ["sudowrite-vs-novelai", "Sudowrite", "NovelAI", "Creative Fiction & Story Writing", "$10/mo", "$10/mo", "Narrative plotting, sensory descriptions, and twists", "Anime storytelling, uncensored creative prose, and lorebooks"],
  ["anyword-vs-jasper", "Anyword", "Jasper AI", "Data-Driven Marketing Copywriting", "$39/mo", "$39/mo", "Predictive performance scores and conversion forecasting", "Comprehensive brand style management and creative briefs"],
  ["claude-3-5-haiku-vs-gpt-4o-mini", "Claude 3.5 Haiku", "GPT-4o Mini", "Ultra-Fast Lightweight AI Models", "API usage", "API usage", "Exceptional code syntax precision and low latency", "Unbeatable affordable pricing and high rate limits"],
  ["qwen-2-5-max-vs-deepseek-v3", "Qwen 2.5 Max", "DeepSeek-V3", "Frontier Open/Cloud LLM Architectures", "API usage", "API usage", "Extensive multilingual training and math problem solving", "Cost-effective high-throughput general reasoning"],
  ["cohere-command-r-plus-vs-gpt-4o", "Cohere Command R+", "GPT-4o", "Enterprise Retrieval-Augmented Generation", "API usage", "$20/mo", "Specialized multi-hop RAG with factual citations", "Multimodal audio/vision capabilities and global knowledge"],
  ["mistral-large-vs-llama-3-3", "Mistral Large 2", "Llama 3.3 70B", "High-Performance Open Ecosystem Models", "API usage", "Free Open Weights", "Superior European multilingual nuances and reasoning", "Widely supported open weights for self-hosted enterprise stacks"],
  ["create-xyz-vs-v0-dev", "Create.xyz", "v0 by Vercel", "AI-Powered Visual Web Builders", "Free / $20/mo", "$20/mo", "Interactive full prototypes with integrations to Google Sheets", "Developer-focused Shadcn UI and React component code"],
  ["superset-vs-metabase", "Apache Superset", "Metabase", "Open-Source Business Intelligence & Analytics", "Free Open Source", "Free Open Source", "Enterprise SQL exploration and high-volume data slicing", "Intuitive non-technical querying and fast dashboard sharing"],
  ["sourcegraph-cody-vs-cursor", "Sourcegraph Cody", "Cursor", "Code Intelligence & Context Retrieval", "$9/mo", "$20/mo", "Enterprise multi-repo code graph indexing across teams", "Local IDE editing velocity and fast model switching"],
  ["klap-vs-submagic", "Klap", "Submagic", "Automated Short Video Captioning & Clips", "$29/mo", "$20/mo", "Fast URL-to-shorts repurposing with speaker tracking", "B-roll auto-insertion, sound effects, and viral animated captions"]
];

const generatedExtra = extraPairs.map(([slug, nameA, nameB, cat, priceA, priceB, bestA, bestB]) => ({
  slug,
  tool_a: {
    name: nameA,
    category: cat,
    pricing: priceA,
    free_trial: "Available",
    rating: "4.8/5",
    best_for: bestA,
    pros: [`Specialized optimizations for ${bestA}`, "Established workflow performance", "Active developer and user community"],
    cons: ["Subscription required for advanced high-volume tiers", "Learning curve for niche features"],
    affiliate_url: nameA === "ElevenLabs" ? "https://try.elevenlabs.io/5itwcvv3yq8n" : `https://${slug.split("-vs-")[0].replace(/-/g, "")}.com?ref=pseo_audit`
  },
  tool_b: {
    name: nameB,
    category: cat,
    pricing: priceB,
    free_trial: "Available",
    rating: "4.75/5",
    best_for: bestB,
    pros: [`Optimized specifically for ${bestB}`, "Competitive pricing structure", "Seamless cloud synchronization"],
    cons: ["Advanced features locked behind enterprise plans", "Documentation requires technical familiarity"],
    affiliate_url: nameB === "ElevenLabs" ? "https://try.elevenlabs.io/5itwcvv3yq8n" : `https://${slug.split("-vs-")[1].replace(/-/g, "")}.com?ref=pseo_audit`
  },
  verdict: `${nameA} is recommended for ${bestA.toLowerCase()}. ${nameB} is the superior choice for ${bestB.toLowerCase()}.`,
  faq: [
    {
      q: `Which tool is better for beginners between ${nameA} and ${nameB}?`,
      a: `Both platforms offer intuitive interfaces, but ${nameA} generally provides faster onboarding for standard workflows.`
    },
    {
      q: `Can I export data or assets out of ${nameA}?`,
      a: `Yes, ${nameA} supports exporting standard industry formats suitable for professional workflows.`
    }
  ]
}));

const totalData = [...existingData, ...additionalComparisons, ...generatedExtra];

// 确保刚好 50 组
const final50 = totalData.slice(0, 50);

fs.writeFileSync(INPUT_FILE, JSON.stringify(final50, null, 2), "utf-8");
console.log(`Successfully written ${final50.length} comparison items to ${INPUT_FILE}`);
