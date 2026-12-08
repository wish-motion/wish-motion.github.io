(() => {
  let lang = "zh";
  let activeId = null;

  const I18N = {
    zh: {
      nav_skills: "Skills",
      nav_repos: "Repos",
      nav_wechat: "微信群",
      hero_eyebrow: "wish-motion · 03 skills live",
      hero_l1: "想象力即片场",
      hero_l2: "用代码与 AI 导演",
      hero_l3: "每一帧成片",
      hero_desc:
        "面向视频与动效创作者的开源 Agent Skills 工坊——将代码逐帧渲染、Blender 3D、多模型视频与 CC0 真乐器拧成可验证的工程管线。",
      btn_copy: "copy",
      btn_copied: "✓ copied",
      compat_label: "compatible & wired in",
      rail_hint: "点击 01–06 展开实拍橱窗 · 桌面端按 1–6 快切",
      footer_sub: "by Winhao学AI",
      footer_group: "微信交流群",
    },
    en: {
      nav_skills: "Skills",
      nav_repos: "Repos",
      nav_wechat: "WeChat",
      hero_eyebrow: "wish-motion · 03 skills live",
      hero_l1: "Imagination",
      hero_l2: "wired into every",
      hero_l3: "frame & beat",
      hero_desc:
        "An open-source studio of Agent Skills for video and motion — unifying deterministic code rendering, Blender 3D, locked-tripod AI video, and CC0 real-instrument audio.",
      btn_copy: "copy",
      btn_copied: "✓ copied",
      compat_label: "compatible & wired in",
      rail_hint: "select 01–06 for live showcases · keys 1–6",
      footer_sub: "by Winhao",
      footer_group: "Community",
    },
  };

  const ICONS = {
    "01": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 17c5-6 13-6 18 0"/><circle cx="12" cy="9" r="3.2"/><circle cx="12" cy="9" r="6.5" stroke-opacity="0.45"/></svg>`,
    "02": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="14"/><path d="M9 18v3M15 18v3M7 21h10M10 8.5l5 2.5-5 2.5z"/></svg>`,
    "03": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12v3M8 8v10M12 5v14M16 9v8M20 11v4"/></svg>`,
    "04": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>`,
    "05": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7l8-4 8 4-8 4-8-4z"/><path d="M4 12l8 4 8-4M4 17l8 4 8-4"/></svg>`,
    "06": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM19 14h2v7h-7v-2"/></svg>`,
  };

  const MODULES = [
    {
      id: "01",
      slug: "claude-promo",
      label: { zh: "圆弧/同心圆宣传片", en: "claude-promo" },
      render: (l) => {
        const zh = l === "zh";
        return `
          <div class="panel-grid">
            <div>
              <p class="panel-kicker">skill 01 · geometric match-cut promo</p>
              <h2 class="panel-title">claude-promo</h2>
              <p class="panel-desc">${
                zh
                  ? "5 步做出 Claude 宣传片同款「圆弧地平线 / 同心圆」全动态匹配剪辑短片（独立开源复刻）。先敲定零前奏脉冲与悬崖式骤停配乐，再按物理属性分三路激活全动态，60fps 单帧硬切组装并通过循环 PSNR 与旋向 QA 体检。"
                  : "5-step Claude-style horizon-arc & concentric-circle geometric match-cut promo pipeline (independent open-source recreation). Combines cliff-drop scoring, 3-route motion activation, 60fps hard-cut assembly, and automated loop/spin QA."
              }</p>
              <ul class="spec-list">
                <li><span class="spec-key">${zh ? "双构图" : "Modes"}</span><span>${zh ? "共水平顶切线（平/中/陡 3 档）+ 同心圆中心推拉运镜" : "Co-tangent horizon arcs (flat/mid/steep) + centered dolly circles"}</span></li>
                <li><span class="spec-key">${zh ? "三路引擎" : "3-Route"}</span><span>${zh ? "AI 锁机位视频 + Blender 3D 器物 + Code-to-Video 代码直出" : "Locked-tripod AI video + Blender 3D + Code-to-Video"}</span></li>
                <li><span class="spec-key">${zh ? "内置资产" : "Included"}</span><span>${zh ? "6 张标准底图 · Suno 一刀骤停脚本 · 11 个跨平台自动化脚本" : "6 reference guides · one-cut cliff-drop BGM · 11 cross-platform scripts"}</span></li>
                <li><span class="spec-key">${zh ? "客观 QA" : "QA Gate"}</span><span>${zh ? "循环首尾 PSNR · 骤停分贝差 · LUFS · 静帧与顺时针旋向检查" : "Loop PSNR · drop loudness delta · LUFS · freeze & CW spin check"}</span></li>
              </ul>
              <div class="panel-cmd">
                <span class="prompt-glyph terminal">$</span>
                <code class="terminal">npx skills add wish-motion/skills --skill claude-promo</code>
                <button type="button" class="copy-btn mono-fig" data-copy="npx skills add wish-motion/skills --skill claude-promo">
                  <span class="copy-idle">copy</span><span class="copy-done">✓ copied</span>
                </button>
              </div>
              <div class="panel-actions">
                <a class="action-link primary" href="https://github.com/wish-motion/skills/tree/main/claude-promo" target="_blank" rel="noreferrer noopener">SKILL.md ↗</a>
                <a class="action-link" href="https://github.com/wish-motion/skills/blob/main/claude-promo/%E6%95%99%E7%A8%8B.md" target="_blank" rel="noreferrer noopener">${zh ? "保姆级教程.md ↗" : "Playbook (ZH) ↗"}</a>
              </div>
            </div>
            <div class="media-stack">
              <figure class="media-frame">
                <img src="https://raw.githubusercontent.com/wish-motion/skills/main/claude-promo/assets/arc-demo.gif" alt="claude-promo horizon arc showcase">
                <figcaption>${zh ? "ARC MODE · 共水平顶切线 · 三路全动态 · 15.75s 骤停地球闭环" : "ARC MODE · co-tangent horizon · 3-route motion · cliff-drop loop"}</figcaption>
              </figure>
              <figure class="media-frame">
                <img src="https://raw.githubusercontent.com/wish-motion/skills/main/claude-promo/assets/circle-demo.gif" alt="claude-promo concentric circle showcase">
                <figcaption>${zh ? "CIRCLE MODE · 同圆心变直径 · 中心推拉 · 15.5s 水滴骤停" : "CIRCLE MODE · center-locked zoom · unified CW spin · droplet drop"}</figcaption>
              </figure>
            </div>
          </div>`;
      },
    },
    {
      id: "02",
      slug: "music-mv",
      label: { zh: "十画风代码 MV", en: "music-mv" },
      render: (l) => {
        const zh = l === "zh";
        return `
          <div class="panel-grid">
            <div>
              <p class="panel-kicker">skill 02 · 231★ · 10 native code-drawn styles</p>
              <h2 class="panel-title">music-mv</h2>
              <p class="panel-desc">${
                zh
                  ? "每一帧都由代码画出来的动画音乐 MV 制作引擎，不用视频生成模型抽卡。整支 MV 写在一个网页里，按 BPM、段落突变与逐字歌词精准编排镜头和 45 种转场接法，无头 Chrome 逐帧渲染并封装原曲。"
                  : "Pure-code animated music video engine — every single frame drawn deterministically in one HTML/Canvas/p5.brush page, choreographed to beats, drops, and word-level lyrics, rendered via headless Chrome."
              }</p>
              <ul class="spec-list">
                <li><span class="spec-key">${zh ? "十种画风" : "10 Styles"}</span><span>${zh ? "像素、拼贴、蜡笔水彩、立体书、水墨、皮影、浮世绘、孔版、橡皮管、一笔画" : "Pixel RPG, Collage, Crayon, Diorama, Ink-Wash, Shadow Puppet, Ukiyo-e, Risograph, Rubber-Hose, One-Line"}</span></li>
                <li><span class="spec-key">${zh ? "编排体系" : "Motion"}</span><span>${zh ? "7 种整片转场方案 · 45 种衔接手法 · 逐字跟唱歌词" : "7 whole-film transition plans · 45 transitions · word-level lyrics"}</span></li>
                <li><span class="spec-key">${zh ? "自动质检" : "QA Gate"}</span><span>${zh ? "接触表抽帧 · 节奏帧差扫描 · 逐帧歌词核对 · 原曲响度封装" : "Contact sheets · frame-diff rhythm check · per-frame lyric sync"}</span></li>
              </ul>
              <div class="panel-cmd">
                <span class="prompt-glyph terminal">$</span>
                <code class="terminal">npx skills add wish-motion/skills --skill music-mv</code>
                <button type="button" class="copy-btn mono-fig" data-copy="npx skills add wish-motion/skills --skill music-mv">
                  <span class="copy-idle">copy</span><span class="copy-done">✓ copied</span>
                </button>
              </div>
              <div class="panel-actions">
                <a class="action-link primary" href="https://github.com/wish-motion/music-mv" target="_blank" rel="noreferrer noopener">wish-motion/music-mv ↗</a>
                <a class="action-link" href="https://github.com/wish-motion/skills/blob/main/music-mv/%E6%95%99%E7%A8%8B.md" target="_blank" rel="noreferrer noopener">${zh ? "六步教程.md ↗" : "6-Step Playbook ↗"}</a>
              </div>
            </div>
            <div class="media-stack grid-2">
              <figure class="media-frame">
                <img src="https://raw.githubusercontent.com/wish-motion/skills/main/music-mv/docs/style-pixel.gif" alt="pixel style">
                <figcaption>${zh ? "01 · 像素游戏风" : "01 · Pixel RPG"}</figcaption>
              </figure>
              <figure class="media-frame">
                <img src="https://raw.githubusercontent.com/wish-motion/skills/main/music-mv/docs/style-collage.gif" alt="collage style">
                <figcaption>${zh ? "02 · 纸艺拼贴绘本" : "02 · Paper Collage"}</figcaption>
              </figure>
              <figure class="media-frame">
                <img src="https://raw.githubusercontent.com/wish-motion/skills/main/music-mv/docs/style-ink-wash.gif" alt="ink-wash style">
                <figcaption>${zh ? "03 · 中国水墨" : "03 · Chinese Ink-Wash"}</figcaption>
              </figure>
              <figure class="media-frame">
                <img src="https://raw.githubusercontent.com/wish-motion/skills/main/music-mv/docs/style-diorama.gif" alt="diorama style">
                <figcaption>${zh ? "04 · 纸艺立体书" : "04 · Papercraft Diorama"}</figcaption>
              </figure>
            </div>
          </div>`;
      },
    },
    {
      id: "03",
      slug: "real-music",
      label: { zh: "CC0 真乐器配乐", en: "real-music" },
      render: (l) => {
        const zh = l === "zh";
        return `
          <div class="panel-grid">
            <div>
              <p class="panel-kicker">skill 03 · cc0 acoustic sampler &amp; bgm extender</p>
              <h2 class="panel-title">real-music</h2>
              <p class="panel-desc">${
                zh
                  ? "告别塑料正弦波与音频大模型卡点飘移。内置 40+ 件经实测校准八度与起音延迟的 CC0 公共领域真乐器录音，支持 Python 毫秒级写谱、35dB+ 宣传片悬崖骤停空气留白，以及拍点网格 DP 现成配乐无缝接长。"
                  : "Commercial-safe soundtracks rendered from 40+ calibrated CC0 acoustic recordings with exact millisecond Python scores, 35dB+ promo cliff-drop air bridges, and beat-grid DP seamless BGM extension."
              }</p>
              <ul class="spec-list">
                <li><span class="spec-key">${zh ? "真乐器库" : "Sampler"}</span><span>${zh ? "Kawai 三角钢琴、竖琴、八音盒、钟琴、马林巴、拨奏/长音弦乐、原声卡洪等" : "Grand piano, harp, music box, glockenspiel, marimba, strings, cajon & more"}</span></li>
                <li><span class="spec-key">${zh ? "骤停混音" : "Cliff Drop"}</span><span>${zh ? "高潮帧 15ms 干脆切断低音脉冲，留 >520Hz 宽声场厅堂泛音悬停" : "15ms cut at drop beat, leaving >520Hz wide-stereo hall air bridge"}</span></li>
                <li><span class="spec-key">${zh ? "无缝接长" : "Extender"}</span><span>${zh ? "无需采样库，直接把 1 分钟现成 BGM 按拍点无感接长到 5 分钟" : "Zero-sample DP beat-grid splicer to extend existing BGM cleanly"}</span></li>
                <li><span class="spec-key">${zh ? "6 项自检" : "Audio QA"}</span><span>${zh ? "melody 主旋律占比 · sections 分段起伏 · bands 频段 · mono 单声道兼容" : "melody clarity · section dynamics · spectral bands · mono compatibility"}</span></li>
              </ul>
              <div class="panel-cmd">
                <span class="prompt-glyph terminal">$</span>
                <code class="terminal">npx skills add wish-motion/skills --skill real-music</code>
                <button type="button" class="copy-btn mono-fig" data-copy="npx skills add wish-motion/skills --skill real-music">
                  <span class="copy-idle">copy</span><span class="copy-done">✓ copied</span>
                </button>
              </div>
              <div class="panel-actions">
                <a class="action-link primary" href="https://github.com/wish-motion/real-music" target="_blank" rel="noreferrer noopener">wish-motion/real-music ↗</a>
                <a class="action-link" href="https://github.com/wish-motion/skills/blob/main/real-music/%E6%95%99%E7%A8%8B.md" target="_blank" rel="noreferrer noopener">${zh ? "使用教程.md ↗" : "Playbook (ZH) ↗"}</a>
              </div>
            </div>
            <div class="media-stack">
              <figure class="media-frame">
                <img src="https://raw.githubusercontent.com/wish-motion/skills/main/real-music/assets/demo.gif" alt="real-music CC0 acoustic sampler waveform">
                <figcaption>${zh ? "REAL-MUSIC · 40+ CC0 真乐器采样 · 39.6 dB 悬崖骤停实测" : "REAL-MUSIC · 40+ CC0 instruments · 39.6 dB verified cliff-drop"}</figcaption>
              </figure>
            </div>
          </div>`;
      },
    },
    {
      id: "04",
      slug: "pipeline",
      label: { zh: "四路工程管线", en: "pipeline" },
      render: (l) => {
        const zh = l === "zh";
        return `
          <div>
            <p class="panel-kicker">architecture · 4-engine studio routing + objective qa</p>
            <h2 class="panel-title">${zh ? "为什么这套 Skill 做出来的片子不像 PPT？" : "Four specialized engines, verified by scripts."}</h2>
            <p class="panel-desc">${
              zh
                ? "我们不迷信单一模型一把梭，而是按物理属性把每个镜头与每条音轨路由给最擅长的引擎，再由客观脚本替看不见画面的 Agent 把住验收关。"
                : "Instead of forcing one generative model to do everything, wish-motion routes every shot and audio stem to the right deterministic or generative engine — gated by objective QA scripts."
            }</p>
            <div class="matrix-grid">
              <div class="matrix-cell">
                <div class="cell-top"><span class="cell-code">01 / CODE-TO-VIDEO</span><span class="cell-tag">deterministic</span></div>
                <p class="cell-desc">${zh ? "Canvas 2D / p5.brush / PIL / NumPy 帧级直出：蓝图、波谱、跳格刻度、10 画风音乐 MV 与逐字歌词，0 抽卡成本。" : "Canvas 2D, p5.brush, and Python frame synthesis for blueprints, spectrograms, 10-style MVs, and frame-locked typography."}</p>
              </div>
              <div class="matrix-cell">
                <div class="cell-top"><span class="cell-code">02 / BLENDER 3D</span><span class="cell-tag">orthographic</span></div>
                <p class="cell-desc">${zh ? "正交相机像素级锁死弧顶或圆心，渲染陶坯、怀表齿轮、星盘、立体纸艺等精密旋转器物，绝不糊齿变歪。" : "Orthographic camera geometric locking for rotating mechanical props, ceramics, horology, and physical lighting."}</p>
              </div>
              <div class="matrix-cell">
                <div class="cell-top"><span class="cell-code">03 / AI LOCKED-TRIPOD</span><span class="cell-tag">organic motion</span></div>
                <p class="cell-desc">${zh ? "用标准几何底图先垫图校准再图生视频，只负责海浪、火苗、星云、活物等自然流体，脚本截最稳区间提速转 60fps。" : "Geometry-guided image generation + locked-tripod video synthesis dedicated to oceans, flames, clouds, and living textures."}</p>
              </div>
              <div class="matrix-cell">
                <div class="cell-top"><span class="cell-code">04 / CC0 ACOUSTIC + QA</span><span class="cell-tag">commercial-safe</span></div>
                <p class="cell-desc">${zh ? "真实 CC0 乐器按毫秒写谱与悬崖骤停混音；所有成片交付前强跑接触表、循环 PSNR、LUFS、帧差节奏与旋向检测。" : "Real CC0 instrument scoring and cliff-drop mixdowns paired with contact sheets, loop PSNR, LUFS, and rhythm QA checks."}</p>
              </div>
            </div>
          </div>`;
      },
    },
    {
      id: "05",
      slug: "repositories",
      label: { zh: "开源仓库矩阵", en: "repos" },
      render: (l) => {
        const zh = l === "zh";
        return `
          <div>
            <p class="panel-kicker">open source · 05 public repositories</p>
            <h2 class="panel-title">${zh ? "wish-motion 开源仓库矩阵" : "Open-Source Repository Matrix"}</h2>
            <p class="panel-desc">${
              zh
                ? "所有仓库均采用 MIT 协议开源，零私有路径、零敏感信息，支持跨平台本地运行或直接由 Agent 接管。"
                : "All repositories are MIT-licensed, audited for zero private paths, and ready for both direct local usage and coding agents."
            }</p>
            <div class="matrix-grid">
              <a class="matrix-cell" href="https://github.com/wish-motion/skills" target="_blank" rel="noreferrer noopener">
                <div class="cell-top"><span class="cell-code">wish-motion/skills ↗</span><span class="cell-tag">monorepo</span></div>
                <p class="cell-desc">${zh ? "核心 Agent Skills 聚合仓（claude-promo / music-mv / real-music），一条 npx 命令装全套。" : "All-in-one AI Agent skills repository installable via a single npx command."}</p>
              </a>
              <a class="matrix-cell" href="https://github.com/wish-motion/music-mv" target="_blank" rel="noreferrer noopener">
                <div class="cell-top"><span class="cell-code">wish-motion/music-mv ↗</span><span class="cell-tag">231★ · 12 forks</span></div>
                <p class="cell-desc">${zh ? "纯代码 10 画风动画音乐 MV 引擎独立仓，内置全部原生画风源码示范。" : "Standalone pure-code 10-style animated music video engine with word-level lyrics."}</p>
              </a>
              <a class="matrix-cell" href="https://github.com/wish-motion/real-music" target="_blank" rel="noreferrer noopener">
                <div class="cell-top"><span class="cell-code">wish-motion/real-music ↗</span><span class="cell-tag">python audio</span></div>
                <p class="cell-desc">${zh ? "独立可克隆的 40+ CC0 真乐器 Python 编曲、悬崖骤停混音与 BGM 无缝接长工具。" : "Standalone CC0 acoustic Python scoring engine, cliff-drop mixdown & beat-grid BGM extender."}</p>
              </a>
              <a class="matrix-cell" href="https://github.com/wish-motion/wish-motion.github.io" target="_blank" rel="noreferrer noopener">
                <div class="cell-top"><span class="cell-code">wish-motion.github.io ↗</span><span class="cell-tag">github pages</span></div>
                <p class="cell-desc">${zh ? "本站源码：零框架 HTML / CSS / Canvas Shader 展示页。" : "Zero-framework HTML, CSS, and Bayer-dithered Canvas source of this site."}</p>
              </a>
            </div>
            <div class="roadmap-box">
              <p class="roadmap-head">${zh ? "roadmap · 即将陆续开源" : "roadmap · coming next"}</p>
              <div class="roadmap-list">
                <span><code>beat-photo-reveal</code> — ${zh ? "黑白照片踩鼓点几何蒙版逐拍上色" : "beat-synced geometric monochrome-to-color photo reveal"}</span>
                <span><code>xray-code-wipe</code> — ${zh ? "光刃剖开画面露出蓝图与活体代码" : "optical blade wipe exposing live blueprint & code"}</span>
                <span><code>spatial-motion</code> — ${zh ? "亮场无硬切 3D 空间大画布动效语法" : "cut-free light-stage 3D spatial motion grammar"}</span>
              </div>
            </div>
          </div>`;
      },
    },
    {
      id: "06",
      slug: "community",
      label: { zh: "微信交流群", en: "wechat" },
      render: (l) => {
        const zh = l === "zh";
        return `
          <div class="panel-grid">
            <div>
              <p class="panel-kicker">community · wechat group &amp; co-creation</p>
              <h2 class="panel-title">${zh ? "加入 wish-motion 微信交流群" : "Join the wish-motion Community"}</h2>
              <p class="panel-desc">${
                zh
                  ? "使用 Skill 时遇到问题、想交流 AI 视频 / 代码动效 / Blender 3D / 原创配乐工作流，或者想一起往 wish-motion 贡献新 Skill，欢迎微信扫码添加并备注 wish-motion 拉你进微信交流群。"
                  : "Scan the QR code on WeChat and mention wish-motion to join our creator community group for AI video pipelines, skill co-creation, and Q&A — or open a PR on GitHub."
              }</p>
              <ul class="spec-list">
                <li><span class="spec-key">${zh ? "微信群" : "WeChat"}</span><span>${zh ? "右侧扫码添加，备注「wish-motion」拉进交流群" : "Scan QR on the right with note \"wish-motion\""}</span></li>
                <li><span class="spec-key">${zh ? "内容更新" : "Channels"}</span><span>${zh ? "抖音 / B 站 / 小红书 / 视频号搜「Winhao学AI」" : "Douyin / Bilibili / Xiaohongshu: Winhao学AI"}</span></li>
                <li><span class="spec-key">${zh ? "组织共创" : "Co-Create"}</span><span>${zh ? "欢迎向 wish-motion/skills 提 PR 或申请加入维护团队" : "Open PRs on wish-motion/skills or apply to join the org"}</span></li>
              </ul>
              <div class="panel-actions">
                <a class="action-link primary" href="https://github.com/wish-motion/.github/issues/new?template=join-org.yml" target="_blank" rel="noreferrer noopener">${zh ? "申请加入组织共创 ↗" : "Apply to Join Org ↗"}</a>
                <a class="action-link" href="https://github.com/wish-motion/skills/blob/main/CONTRIBUTING.md" target="_blank" rel="noreferrer noopener">CONTRIBUTING.md ↗</a>
                <a class="action-link" href="https://github.com/wish-motion" target="_blank" rel="noreferrer noopener">github.com/wish-motion ↗</a>
              </div>
            </div>
            <div>
              <div class="qr-panel">
                <img src="https://raw.githubusercontent.com/wish-motion/.github/main/profile/wechat-qr.jpg" alt="Winhao 微信交流群二维码">
                <p>${zh ? "微信扫码添加 · 备注 <strong>wish-motion</strong> 进群" : "WeChat QR · note <strong>wish-motion</strong> to join"}</p>
              </div>
            </div>
          </div>`;
      },
    },
  ];

  // Clipboard helper
  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    if (btn) {
      btn.classList.add("copied");
      setTimeout(() => btn.classList.remove("copied"), 1500);
    }
  }

  // Build desktop & mobile rails
  function buildRails() {
    const html = MODULES.map(
      (m) => `
      <button type="button" class="rail-btn" data-open="${m.id}" aria-label="${m.slug}" aria-pressed="false">
        ${ICONS[m.id]}
        <span class="rail-num">${m.id}</span>
        <span class="rail-tip">${m.id} · ${m.label[lang]}</span>
      </button>`
    ).join("");
    const dRail = document.getElementById("desktopRail");
    const mRail = document.getElementById("mobileRail");
    if (dRail) dRail.innerHTML = html;
    if (mRail) mRail.innerHTML = html;
    syncRailState();
  }

  function syncRailState() {
    document.querySelectorAll(".rail-btn").forEach((btn) => {
      const isAct = btn.dataset.open === activeId;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-pressed", String(isAct));
    });
  }

  const overlay = document.getElementById("overlay");
  const overlayBody = document.getElementById("overlayBody");
  const panelIdx = document.getElementById("panelIdx");
  const panelSlug = document.getElementById("panelSlug");

  function openPanel(id) {
    const mod = MODULES.find((m) => m.id === id);
    if (!mod) return;
    if (activeId === id) {
      closePanel();
      return;
    }
    activeId = id;
    panelIdx.textContent = mod.id;
    panelSlug.textContent = mod.slug;
    overlayBody.innerHTML = mod.render(lang);
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    overlay.scrollTop = 0;
    syncRailState();
  }

  function closePanel() {
    activeId = null;
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    syncRailState();
  }

  function stepPanel(delta) {
    if (!activeId) return;
    const idx = MODULES.findIndex((m) => m.id === activeId);
    const next = MODULES[(idx + delta + MODULES.length) % MODULES.length];
    activeId = null;
    openPanel(next.id);
  }

  function applyLang(nextLang) {
    lang = nextLang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    const tBtn = document.getElementById("langToggle");
    if (tBtn) tBtn.textContent = lang === "zh" ? "EN" : "中文";
    buildRails();
    if (activeId) {
      const mod = MODULES.find((m) => m.id === activeId);
      if (mod) overlayBody.innerHTML = mod.render(lang);
    }
  }

  // Event delegation
  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (opener) {
      e.preventDefault();
      openPanel(opener.dataset.open);
      return;
    }
    const copyTarget = e.target.closest("[data-copy]");
    if (copyTarget) {
      copyText(copyTarget.dataset.copy, copyTarget);
    }
  });

  document.getElementById("brandHome")?.addEventListener("click", (e) => {
    e.preventDefault();
    closePanel();
  });
  document.getElementById("closeOverlay")?.addEventListener("click", closePanel);
  document.getElementById("prevPanel")?.addEventListener("click", () => stepPanel(-1));
  document.getElementById("nextPanel")?.addEventListener("click", () => stepPanel(1));
  document.getElementById("langToggle")?.addEventListener("click", () => applyLang(lang === "zh" ? "en" : "zh"));

  // Installer tabs
  const installCmd = document.getElementById("installCmd");
  const installHint = document.getElementById("installHint");
  document.querySelectorAll(".install-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".install-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      installCmd.textContent = tab.dataset.cmd;
      if (installHint) installHint.textContent = tab.dataset.hint;
    });
  });

  document.getElementById("copyBtn")?.addEventListener("click", (e) => {
    copyText(installCmd.textContent.trim(), e.currentTarget);
  });

  // Keyboard shortcuts (1-6, Esc, Left/Right)
  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "Escape" && activeId) {
      closePanel();
    } else if (e.key === "ArrowLeft" && activeId) {
      stepPanel(-1);
    } else if (e.key === "ArrowRight" && activeId) {
      stepPanel(1);
    } else if (/^[1-6]$/.test(e.key)) {
      openPanel("0" + e.key);
    }
  });

  // Bayer 4x4 Ordered-Dithered Pixelated Horizon-Wave Shader Canvas (omp.sh dark aesthetic)
  const canvas = document.getElementById("shaderCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const BAYER = [
      [0, 8, 2, 10],
      [12, 4, 14, 6],
      [3, 11, 1, 9],
      [15, 7, 13, 5],
    ];
    let pw = 180;
    let ph = 108;
    let img = null;

    const resize = () => {
      const aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      ph = 108;
      pw = Math.max(96, Math.min(220, Math.round(ph * aspect)));
      canvas.width = pw;
      canvas.height = ph;
      img = ctx.createImageData(pw, ph);
    };
    resize();
    window.addEventListener("resize", resize);

    let last = 0;
    const render = (ms) => {
      requestAnimationFrame(render);
      if (ms - last < 42) return; // ~24fps crisp retro shader cadence, low CPU
      last = ms;
      const t = ms * 0.00055;
      const data = img.data;

      for (let y = 0; y < ph; y++) {
        const ny = y / ph;
        for (let x = 0; x < pw; x++) {
          const nx = x / pw;

          // Asymmetric glowing horizon-arc & concentric wave field on the right/bottom
          const dx = (nx - 0.78) * 1.35;
          const dy = (ny - 0.62) * 1.1;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Horizon arc crest
          const arcY = 0.56 + Math.pow(nx - 0.68, 2) * 0.85 + Math.sin(nx * 5.2 + t * 1.1) * 0.035;
          const arcBand = Math.exp(-Math.pow((ny - arcY) * 7.5, 2));

          // Concentric wave ripples
          const ripple = (Math.sin(dist * 16.0 - t * 2.4) * 0.5 + 0.5) * Math.exp(-dist * 1.9);

          // Organic aurora drift
          const drift =
            Math.sin(nx * 3.6 + t) * Math.cos(ny * 4.2 - t * 0.8) * 0.25 +
            Math.sin((nx + ny) * 5.0 - t * 1.3) * 0.15;

          const energy = Math.max(0, Math.min(1, arcBand * 0.68 + ripple * 0.42 + Math.max(0, drift) * 0.32));

          // Ordered Bayer dithering for authentic pixelated retro-terminal texture
          const threshold = (BAYER[y & 3][x & 3] + 0.5) / 16.0;
          const q = Math.floor(energy * 5.2 + threshold * 0.85) / 5.0;

          let r = 9;
          let g = 9;
          let b = 11;

          if (q > 0.12) {
            // Blend deep violet -> vivid magenta -> luminous cyan crest
            const mixCyan = Math.max(0, Math.min(1, (nx - 0.52) * 1.8 + (0.55 - ny) * 0.9));
            const magR = 235;
            const magG = 68;
            const magB = 158;
            const cyR = 64;
            const cyG = 216;
            const cyB = 228;
            const vioR = 118;
            const vioG = 58;
            const vioB = 205;

            const k = Math.min(1, (q - 0.12) * 1.2);
            const cR = vioR * (1 - k) + (magR * (1 - mixCyan) + cyR * mixCyan) * k;
            const cG = vioG * (1 - k) + (magG * (1 - mixCyan) + cyG * mixCyan) * k;
            const cB = vioB * (1 - k) + (magB * (1 - mixCyan) + cyB * mixCyan) * k;

            const strength = Math.min(0.62, q * 0.58);
            r = Math.round(9 + (cR - 9) * strength);
            g = Math.round(9 + (cG - 9) * strength);
            b = Math.round(11 + (cB - 11) * strength);
          }

          const p = (y * pw + x) * 4;
          data[p] = r;
          data[p + 1] = g;
          data[p + 2] = b;
          data[p + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };
    requestAnimationFrame(render);
  }

  buildRails();
  applyLang("zh");
})();
