export interface ResourceMode {
  combo: string;
  mode: string;
  badge?: string;
  highlight?: boolean;
  summary: string;
  details: string[];
}

export interface ShortcutItem {
  keys: string[];
  context?: string;
  effect: string;
}

export interface McpToolItem {
  name: string;
  category: 'status' | 'content' | 'tutor' | 'media' | 'control';
  capability: string;
  example: string;
}

export interface OidScenario {
  id: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G';
  title: string;
  subtitle: string;
  resources: string;
  audioSource: string;
  recommendedMode: string;
  rules: string;
  needFfmpeg: boolean;
  ffmpegNote: string;
  advice: string;
  tagColor: string;
}

export interface OidExportOption {
  name: string;
  values: string;
  highlight?: string;
}

export interface FaqItem {
  id: string;
  q: string;
  a: string;
  tags: string[];
}

export const RESOURCE_MODES: ResourceMode[] = [
  {
    combo: '纯 PDF（.pdf）',
    mode: '绘本 / 图书阅读模式',
    summary: '竖屏单页、横屏智能双页，支持点按查词、盲听遮字与互动跳转',
    details: [
      '竖屏单页 / 横屏智能双页拼屏',
      '英文单词点按查词与英美发音',
      '听力盲听遮字模式与交互跳转链接',
      '自动连读下一本（5 秒倒计时面板）',
    ],
  },
  {
    combo: 'PDF + 音频（.mp3 / .m4a 等）',
    mode: '听绘本模式（可升级同步）',
    summary: '边看绘本边听伴读音频，支持随时一键生成或手动制作同步文件',
    details: [
      '0.4x ~ 2.0x 全局记忆倍速播放',
      '支持快进 / 快退与遥控器快捷控制',
      '点击「编辑音频同步」即可升级同步模式',
      '适合尚未制作 .sync.json 的绘本资源',
    ],
  },
  {
    combo: 'PDF + 音频 + .sync.json（或 .srt / 词级 .json）',
    mode: '自动音画同步模式',
    badge: '强烈推荐',
    highlight: true,
    summary: '音频自动翻页 + 页级 / 句子级 / 单词级实时高亮跟随',
    details: [
      '音频播放自动精准翻页，解放双手',
      'v2 三级同步：页级 / 句子级 / 单词级高亮',
      '翻页或拖动进度条与音频双向联动',
      '支持同名 .srt / 词级 .json 一键自动生成',
    ],
  },
  {
    combo: '纯音频（.mp3 / .m4a，可选同名 .srt）',
    mode: '音频精听模式',
    summary: '有字幕点句即播，无字幕自动 FFmpeg 静音分句 + 波形展示',
    details: [
      '有 .srt：80% 区域滚动字幕，点句即播',
      '无 .srt：静音分句（-35dB / 0.3s）与波形条',
      '默认开启「逐句播放」，单句复读超方便',
      '0.4x ~ 2.0x 倍速 + 遥控器方向键全适配',
    ],
  },
  {
    combo: '视频（.mp4 / .mkv 等，可选外挂或内嵌字幕）',
    mode: '视频精听模式',
    badge: '回看显字幕',
    summary: '支持 17 种格式，独创「回看显字幕」训练盲听与按句精听',
    details: [
      '默认「回看显字幕」/ 一键切「开启字幕」',
      '自动匹配外挂字幕或提取视频内嵌英文字幕',
      '字幕点词自动暂停查词发音，关闭即续播',
      '按句回退、长按 ±15s、自动下一集与截帧封面',
    ],
  },
  {
    combo: '词典数据库（.db）',
    mode: '离线词典一键导入',
    summary: '在书库直接点击 StarDict SQLite .db 文件一键下载导入',
    details: [
      '默认内置 4 万词 stardict40000cn.db',
      '兼容本地 / WebDAV / SMB 书源中的 .db 文件',
      '导入后在「设置 → 字典管理」自由切换',
      '支持智能词形还原（复数/过去式/进行时）',
    ],
  },
];

export const SUPPORTED_EXTENSIONS = [
  { label: '图书', items: ['.pdf'], color: 'bg-sky-50 text-sky-700 border-sky-200' },
  {
    label: '音频',
    items: ['.mp3', '.m4a', '伴读/编辑器还探测: .wav .aac .m4b .flac'],
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    label: '视频（17种）',
    items: [
      '.mp4', '.mkv', '.m4v', '.mov', '.webm', '.ts', '.mts', '.m2ts',
      '.avi', '.wmv', '.rmvb', '.rm', '.flv', '.f4v', '.mpg', '.mpeg', '.vob',
    ],
    color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    label: '字幕 / 同步',
    items: ['.sync.json', '.srt', '.vtt', '词级转写 .json (WhisperX)'],
    color: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  {
    label: '离线词典',
    items: ['.db（StarDict SQLite 格式）'],
    color: 'bg-rose-50 text-rose-700 border-rose-200',
  },
];

export const SHORTCUT_GROUPS: {
  id: string;
  title: string;
  subtitle: string;
  items: ShortcutItem[];
}[] = [
  {
    id: 'library',
    title: '书库主页',
    subtitle: 'LibraryHomePage',
    items: [
      { keys: ['↑', '↓', '←', '→', 'Tab'], effect: '在书库网格、书源栏与顶部按钮之间移动焦点' },
      { keys: ['Enter', '遥控器 确定'], effect: '进入选中目录，或打开书籍 / 视频 / 音频 / 词典' },
      { keys: ['Esc', '遥控器 返回'], effect: '返回上一级目录（在根目录时弹出退出确认）' },
    ],
  },
  {
    id: 'reader',
    title: 'PDF 阅读页',
    subtitle: 'ReaderPage',
    items: [
      { keys: ['←', '→'], context: '短按（普通页文档区）', effect: '上一页 / 下一页' },
      { keys: ['←', '→'], context: '长按（普通页文档区）', effect: '快速跳页模式，约每 0.8 秒连续跳 10 页' },
      { keys: ['PageUp', 'PageDown'], context: '普通页', effect: '上一页 / 下一页' },
      { keys: ['↑', '↓', 'Tab'], effect: '在「文档区」与「底部音频条」之间切换焦点（含跳转链接页请用 Tab）' },
      { keys: ['←', '→'], context: '音频区焦点', effect: '有同步文件时按页切换；无同步文件时快退 / 快进 10 秒' },
      { keys: ['Space', '媒体播放键'], effect: '播放 / 暂停伴读音频' },
      { keys: ['Enter', '遥控器 确定'], effect: '音频区：播放/暂停；链接页：进入选中链接；普通文档区：显隐底部音频条' },
      { keys: ['菜单', 'Info', 'F1'], effect: '显示 / 隐藏底部音频控制条' },
      { keys: ['↑', '↓', '←', '→'], context: '含跳转链接页文档区', effect: '二维空间方向切换当前页的高亮跳转链接' },
      { keys: ['Backspace'], effect: '若存在跳转历史，返回跳转前的页面（最多记忆 50 步）' },
      { keys: ['Esc', '遥控器 返回'], effect: '关闭查词卡片 / 取消连读弹窗 / 退出当前书籍' },
      { keys: ['鼠标点击左 / 右区'], context: '桌面端', effect: '上一页 / 下一页（点英文单词优先查词，点链接优先跳转）' },
      { keys: ['滚轮', 'Ctrl + 滚轮'], context: '桌面端', effect: '普通翻 1 页 / 快速跳 10 页' },
      { keys: ['单指 / 双指左右滑动'], context: '触屏端', effect: '翻 1 页 / 快速跳 10 页（点击空白处显隐底部音频条）' },
    ],
  },
  {
    id: 'video',
    title: '视频精听页',
    subtitle: 'VideoSentencePage',
    items: [
      { keys: ['Space', 'Enter', '确定'], context: '无按钮聚焦时', effect: '播放 / 暂停' },
      { keys: ['←', '→'], context: '短按', effect: '回退上一句（并触发回看显字幕）/ 跳转下一句（无字幕时 ±5 秒）' },
      { keys: ['←', '→'], context: '长按', effect: '连续 ±15 秒快速快退 / 快进' },
      { keys: ['↑', '↓'], effect: '在播放画面与顶部「自动下一集」「字幕模式」按钮间循环切换焦点' },
      { keys: ['Ctrl + S', 'Cmd + S'], context: '桌面端', effect: '截取当前视频帧并更新为书库封面缩略图' },
      { keys: ['双击左 / 中 / 右 1/3'], context: '触屏 / 鼠标', effect: '上一句 / 播放暂停 / 下一句' },
      { keys: ['单击画面'], effect: '显示 / 隐藏悬浮控制栏' },
      { keys: ['点击字幕英文单词'], effect: '自动暂停视频并弹出查词与英美发音卡片，关闭后自动续播' },
    ],
  },
  {
    id: 'audio',
    title: '音频精听页',
    subtitle: 'AudioSentencePage',
    items: [
      { keys: ['↑', '↓'], effect: '在「顶部栏 → 波形/字幕区 → 进度条 → 底部控制栏」之间切换焦点' },
      { keys: ['←', '→'], effect: '波形或进度条聚焦时切换上一句 / 下一句；控制栏聚焦时切换按钮' },
      { keys: ['Space', 'Enter', '确定'], effect: '播放 / 暂停 或 触发当前聚焦按钮' },
      { keys: ['点击任意字幕句'], context: '字幕模式', effect: '立即跳转并播放该句' },
    ],
  },
  {
    id: 'stats',
    title: '阅读统计页',
    subtitle: 'StatsDashboardPage',
    items: [
      { keys: ['↑', '↓', 'PageUp', 'PageDown'], effect: '按屏高 70% 平滑上下翻页浏览图表与榜单' },
      { keys: ['Home', 'End'], effect: '快速滚回顶部 / 滚到底部' },
    ],
  },
];

export const MCP_TOOLS: McpToolItem[] = [
  {
    name: 'get_current_reading_status',
    category: 'status',
    capability: '获取当前阅读/播放作品名、页码、双页状态、章节、进度百分比或播放时间',
    example: '“小智，我当前在读什么？”',
  },
  {
    name: 'get_current_content',
    category: 'content',
    capability: '获取当前页全文（横屏双页自动合并两页）或当前音视频台词及前后文',
    example: '“小智，这一页内容是什么？”',
  },
  {
    name: 'get_book_intro',
    category: 'status',
    capability: '获取当前书籍/视频的格式、篇幅与作品简介',
    example: '“小智，介绍一下这本书”',
  },
  {
    name: 'get_chapter_info',
    category: 'status',
    capability: '获取当前所在章节名称、起止页码与总体阅读进度',
    example: '“小智，当前是哪个章节？”',
  },
  {
    name: 'get_book_chapters',
    category: 'content',
    capability: '获取全书完整章节目录列表（融合 PDF 书签大纲 + OCR 模糊识别）',
    example: '“小智，这本书有哪些章节？”',
  },
  {
    name: 'get_current_chapter_text',
    category: 'content',
    capability: '提取并合并当前所在章节的全部页面文本',
    example: '“小智，读取当前章节文本”',
  },
  {
    name: 'get_full_book_text',
    category: 'content',
    capability: '提取整本书文本（支持 start_page / end_page 分段读取，单次上限 100 页防超长）',
    example: '“小智，读取整本书的文本”',
  },
  {
    name: 'explain_difficult_words',
    category: 'tutor',
    capability: '自动提炼当前页/双页或台词的重难点词汇（或指定单词）并输出音标与释义',
    example: '“小智，讲解这一页的生词难词”',
  },
  {
    name: 'explain_grammar_points',
    category: 'tutor',
    capability: '结合当前页或台词原文剖析核心句型、时态与语法要点',
    example: '“小智，讲讲这一页的语法和句型”',
  },
  {
    name: 'read_current_content',
    category: 'tutor',
    capability: '输出清理排版噪点后的纯净文本供小智语音朗读',
    example: '“小智，帮我读一下这一页的内容”',
  },
  {
    name: 'get_video_subtitles',
    category: 'media',
    capability: '获取视频当前播放时间点附近的上下文台词',
    example: '“小智，刚才那句台词是什么？”',
  },
  {
    name: 'get_video_full_subtitles',
    category: 'media',
    capability: '读取当前视频的全量字幕文稿（支持带时间戳 / 纯段落 / 编号列表）',
    example: '“小智，读取视频全部字幕”',
  },
  {
    name: 'get_audio_full_subtitles',
    category: 'media',
    capability: '读取当前精听音频的全量字幕文稿',
    example: '“小智，读取这段音频的全部文本”',
  },
  {
    name: 'get_full_subtitles',
    category: 'media',
    capability: '统一获取当前音视频媒体的完整字幕台词内容',
    example: '“小智，帮我总结全部台词”',
  },
  {
    name: 'search_dictionary',
    category: 'tutor',
    capability: '直接调用呆呆阅读本地内置词典精确查询指定英文单词',
    example: '“小智，查一下单词 dinosaur”',
  },
  {
    name: 'control_reading_page',
    category: 'control',
    capability: '语音控制呆呆阅读执行上一页、下一页或跳转到指定页（智能适配横屏双页）',
    example: '“小智，翻到下一页” / “跳到第 10 页”',
  },
];

export const OID_SCENARIOS: OidScenario[] = [
  {
    id: 'A',
    title: '场景 A · 最佳全自动',
    subtitle: '高精度逐句点读首选',
    resources: '含文本层 PDF + 同名整段 .mp3 + 同名 .json（词级优先）或 .srt（句级）',
    audioSource: '自动执行音频切割（默认）',
    recommendedMode: '每个句子铺一个码（系统默认）',
    rules: '三种自动方案均可选；如需整页听读可手动切换「整页文本一码」或「整页一码」',
    needFfmpeg: true,
    ffmpegNote: '需要（初始化分析静音与波形 + 导出时物理切片）',
    advice: '精度与自动化程度最高：自动逐句框选并做静音边界吸附；片头/片尾未匹配到书页文字的句子保留为 未使用001.mp3 供自由补绑。',
    tagColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
  {
    id: 'B',
    title: '场景 B · 已有页级同步',
    subtitle: '整页护图 / 整页听读',
    resources: '含文本层 PDF + 同名整段 .mp3 + 仅同名 .sync.json（无 .srt / .json）',
    audioSource: '自动执行音频切割（默认）',
    recommendedMode: '整页所有文本部分铺一个码（默认）或 整页铺一个码',
    rules: '「每个句子铺一个码」自动禁用（仅有页级同步缺乏句级时间轴）',
    needFfmpeg: true,
    ffmpegNote: '需要',
    advice: '自动结合 .sync.json 与静音段切分每页音频（页界在静音内则严切去静音，否则相邻页共享连续语音）；低龄绘本建议改选「整页铺一个码」。',
    tagColor: 'bg-sky-100 text-sky-800 border-sky-200',
  },
  {
    id: 'C',
    title: '场景 C · 纯扫描图绘本',
    subtitle: '无文本层整页铺码',
    resources: '纯扫描 / 图片 PDF（无文本层）+ 同名整段 .mp3（可选 .sync.json）',
    audioSource: '自动执行音频切割（默认）',
    recommendedMode: '整页铺一个码（系统默认）',
    rules: '「整页所有文本部分铺一个码」自动禁用；若无 .srt / .json，「每个句子铺一个码」也禁用',
    needFfmpeg: true,
    ffmpegNote: '需要',
    advice: '强烈建议先在阅读器通过「编辑音频同步」校准每页生成 .sync.json 再铺码；无 .sync.json 时系统按静音粗分，进设计器可用底部波形条微调。',
    tagColor: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  {
    id: 'D',
    title: '场景 D · 扫描图 + 字幕',
    subtitle: 'OCR 升级全自动 / 精准切句半手动',
    resources: '纯扫描 / 图片 PDF（无文本层）+ 同名整段 .mp3 + 同名 .srt / .json',
    audioSource: '自动执行音频切割（默认）',
    recommendedMode: '先 OCR 嵌字升级为场景 A；或直接选「每个句子铺一个码」半手动',
    rules: '「整页文本一码」禁用；选「每个句子铺一个码」不自动画框，而是精准切出所有句音频放入左侧 未使用xxx.mp3',
    needFfmpeg: true,
    ffmpegNote: '需要',
    advice: '追求全自动请先 OCR 嵌字；不想 OCR 时用「每个句子铺一个码」先精准切好每句，进设计器直接从左侧拖到对应画面建框绑定，效率极高。',
    tagColor: 'bg-orange-100 text-orange-800 border-orange-200',
  },
  {
    id: 'E',
    title: '场景 E · 仅书和整段音频',
    subtitle: '基础兜底方案',
    resources: '含文本层 PDF + 仅同名整段 .mp3（无 .srt / .json / .sync.json）',
    audioSource: '自动执行音频切割（默认）',
    recommendedMode: '整页所有文本部分铺一个码（默认）或 整页铺一个码',
    rules: '三种方案均可选；若选「每个句子铺一个码」将按标点/行距与静音顺序粗切匹配，准确度低于场景 A',
    needFfmpeg: true,
    ffmpegNote: '需要',
    advice: '建议先升级资源：按页点读先生成 .sync.json（场景 B）；逐句点读先准备 .srt/.json（场景 A）；否则请用底部波形条逐页核对。',
    tagColor: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  {
    id: 'F',
    title: '场景 F · 已有切片 + 逐字稿',
    subtitle: '全程免 FFmpeg 自动对齐',
    resources: '含文本层 PDF + .书籍名_audio/（含 .mp3 + 同名 .txt 或 .srt）',
    audioSource: '使用已切割音频（无整段 .mp3 时默认；共存时可手动切换）',
    recommendedMode: '每个句子铺一个码（系统默认）',
    rules: '三种方案均可选；若 PDF 无文本层则仅「整页铺一个码」可用',
    needFfmpeg: false,
    ffmpegNote: '不需要（复用现成切片，初始化与导出全程免 FFmpeg）',
    advice: '单调对齐文本并过滤报页/全书朗读/版权页/生词表，自动抑制被 ≥2 条分句覆盖的整页合集；若原文件名本身是合规 OID3 码值（如 67112992.mp3 或 67112992+67112993.mp3）将优先保留原码值。',
    tagColor: 'bg-teal-100 text-teal-800 border-teal-200',
  },
  {
    id: 'G',
    title: '场景 G · 已有切片无字幕',
    subtitle: '全程免 FFmpeg 全手动拖放',
    resources: '任意 PDF（有无文本层均可）+ .书籍名_audio/（仅 .mp3，无 .txt / .srt）',
    audioSource: '使用已切割音频（无整段 .mp3 时默认；共存时可手动切换）',
    recommendedMode: '自动进入全手动铺码模式（不展示三种自动方案）',
    rules: '弹窗隐藏铺码方案与文字扩充项并弹出黄色提示，底部按钮变为「进入手动铺码设计器」',
    needFfmpeg: false,
    ffmpegNote: '不需要',
    advice: '跳过自动铺码，页面初始保持空白，所有 .mp3 按自然序号加载至左侧列表，进入设计器后直接拖拽到对应图文位置即可快速建框绑定。',
    tagColor: 'bg-violet-100 text-violet-800 border-violet-200',
  },
];

export const OID_EXPORT_OPTIONS: OidExportOption[] = [
  { name: '纸张规格', values: 'B5 (176×250mm，默认) / A4 (210×297mm) / A5 (148×210mm) / 原始尺寸（1:1 保持原书尺寸与比例）' },
  { name: '打印分辨率', values: '600 DPI（标准生产推荐，兼顾体积与识别率）/ 1200 DPI（高清专业印刷，适合极细码点）' },
  { name: '码点大小', values: '1×1（最隐形，对打印机精度要求高）/ 2×2（黄金识别率，推荐）/ 3×3（强对比度，适合家用入门打印机测试）' },
  { name: 'PDF 图码模式', values: '图码合一（原书底图 + 顶层纯 K 码点一步出图）；图码分离（独立输出纯 K 码点 PDF，开启去黑时同步输出 K=0 书籍底图 PDF）' },
  {
    name: '底图与文字去黑（CMYK 零 K 分色）',
    values: '默认开启。将原书图文中的黑色按灰平衡连续分配至 CMY 复合黑（强制 K=0），仅铺码点阵使用 100% 纯 K 碳黑，彻底避免深色图文干扰点读笔红外摄像头识别',
    highlight: '核心黑科技',
  },
  { name: '背景码点填充未铺码区域', values: '默认关闭，可选开启。在空白区填充破坏校验位的不可识别点阵，不误触发点读，让整页灰阶视觉更均匀美观' },
  {
    name: '点读包格式（支持多选 / 全选）',
    values: '毛毛虫点读笔（.bnl）、小蝌蚪点读笔（.nob）、JoJo 点读笔（.bnf）。底层流式 PDF 写入与后台线程打包，大绘本低内存稳定导出',
    highlight: '三笔通吃',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'q1',
    q: 'Q1. Windows 端提示「未配置外置 FFmpeg」怎么办？',
    a: '请前往「设置 → 外部工具 (Windows) → 外置 FFmpeg」点击「选择 ffmpeg.exe」指定本地解压路径 bin\\ffmpeg.exe（推荐，同目录 ffprobe.exe 会自动识别且立即生效无需重启），或将 FFmpeg 的 bin 目录加入系统环境变量 PATH 后重启应用。',
    tags: ['Windows', 'FFmpeg'],
  },
  {
    id: 'q2',
    q: 'Q2. 为什么点击「编辑音频同步」没有弹出「自动生成音频同步文件」？',
    a: '自动生成需同时满足三个条件：① 同目录尚无 .sync.json；② PDF 自身包含可选中的文本层（纯图片扫描版需先做 OCR）；③ 同目录存在同名 .srt（句子级）或 .json（词级转写文件，并存时优先词级）。若不满足则直接进入手动波形时间轴编辑器。',
    tags: ['音画同步', 'sync.json'],
  },
  {
    id: 'q3',
    q: 'Q3. 为什么 SMB / NAS 书源里的视频点击后提示暂不支持播放？',
    a: '当前版本的视频精听播放器仅支持「本地书库」与「WebDAV」书源，暂不支持直接流式播放 SMB 共享视频。建议在 NAS 上开启 WebDAV（或使用 OpenList / AList 挂载）即可流畅播放并享受自动字幕提取。',
    tags: ['视频', 'SMB', 'NAS'],
  },
  {
    id: 'q4',
    q: 'Q4. iOS / iPadOS 添加本地书库时为什么提示「仅支持填写相对路径」？',
    a: '受苹果 iOS 沙盒路径机制限制（每次重装/更新容器前缀可能变化），iOS 端只允许填写相对于应用 Documents 目录的相对路径（例如 DaiDaiBooks/牛津树，请勿填写 / 开头的绝对路径）。可通过 iOS 系统「文件」App 将绘本放入呆呆阅读文件夹下。',
    tags: ['iOS', '本地书库'],
  },
  {
    id: 'q5',
    q: 'Q5. Android 11 及以上设备扫描不到本地文件夹内容怎么办？',
    a: 'Android 11+ 访问公共存储需要「所有文件访问权限」。首次扫描本地源时程序会自动跳转到系统权限设置页，请找到「呆呆阅读 Readio」开启允许权限后返回即可。',
    tags: ['Android', '权限'],
  },
  {
    id: 'q6',
    q: 'Q6. 如何自定义书库里的书籍封面和文件夹封面？',
    a: '书籍 / 视频封面：打开后会自动生成并缓存；也可在对应目录下建立 .thumbs 文件夹，放入同名图片（如 .thumbs/书名.png）。视频播放页在桌面端还支持按 Ctrl + S / Cmd + S 随时截取当前帧作为封面。文件夹封面：在目标文件夹内建立 .thumbs 子目录，放入 folder.png、folder.jpg 或 folder.jpeg 即可。',
    tags: ['封面', '缩略图'],
  },
  {
    id: 'q7',
    q: 'Q7. 远程书源（WebDAV / SMB）修改同步文件保存失败怎么办？',
    a: '部分网盘或共享目录为只读权限，无法直接 PUT 或写入。此时编辑器会自动弹出「保存到本地」或「另存为…」方案，导出 .sync.json 后可手动上传至对应远程目录，避免编辑心血丢失。',
    tags: ['WebDAV', 'SMB', '同步保存'],
  },
  {
    id: 'q8',
    q: 'Q8. 如何导入新的离线词典？',
    a: '将兼容 StarDict SQLite 格式的 .db 词典文件放入任意书源（本地 / WebDAV / SMB），在呆呆阅读书库中直接点击该 .db 文件并确认下载导入，完成后前往「设置 → 字典管理」勾选切换即可。',
    tags: ['词典', '查词'],
  },
  {
    id: 'q9',
    q: 'Q9. 点读笔铺码打印出来点读不灵敏怎么办？',
    a: '导出时请确认开启「底图与文字去黑（CMYK 零 K 分色）」，分辨率选择 600 DPI 或 1200 DPI，码点推荐 2×2（家用机可尝试 3×3）；印刷时请使用支持真实 CMYK 分色输出（碳黑 K 墨粉或颜料碳黑墨水）的激光/专业印刷设备，提醒商家关闭色彩管理/保留原始 CMYK 分色，避免普通染料黑或彩色混黑导致红外笔头无法识别。',
    tags: ['点读笔', 'OID3', '打印'],
  },
  {
    id: 'q10',
    q: 'Q10. 遇到启动异常或书籍加载失败如何排查反馈？',
    a: '程序内置全局启动异常捕获（会弹窗展示失败步骤与日志路径，并自动写入 startup_error.log）；书籍加载失败页与书源连接错误弹窗均提供「复制日志 / 复制错误详情」按钮，一键复制完整日志反馈即可快速定位原因。',
    tags: ['日志', '排错'],
  },
];
