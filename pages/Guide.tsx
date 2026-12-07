import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  FileJson,
  HardDrive,
  Wifi,
  Edit3,
  HelpCircle,
  BookOpen,
  Film,
  Headphones,
  Gamepad2,
  BarChart3,
  Bot,
  Printer,
  Settings,
  Search,
  Copy,
  Check,
  ChevronDown,
  AlertTriangle,
  Sparkles,
  ExternalLink,
  Layers,
  ShieldCheck,
  FolderTree,
  Volume2,
  EyeOff,
  Link2,
  Cpu,
} from 'lucide-react';
import {
  RESOURCE_MODES,
  SUPPORTED_EXTENSIONS,
  SHORTCUT_GROUPS,
  MCP_TOOLS,
  OID_EXPORT_OPTIONS,
  FAQ_ITEMS,
} from '../components/guide/GuideData';
import OidModeAdvisor from '../components/guide/OidModeAdvisor';

const TOC_ITEMS = [
  { id: 'modes', label: '01 · 媒体资源与六大模式', icon: <Layers size={15} /> },
  { id: 'sources', label: '02 · 书库与多文件源配置', icon: <HardDrive size={15} /> },
  { id: 'reader', label: '03 · PDF 绘本与音画同步', icon: <BookOpen size={15} /> },
  { id: 'media', label: '04 · 视频与音频精听模式', icon: <Film size={15} /> },
  { id: 'shortcuts', label: '05 · 遥控器与键鼠操作速查', icon: <Gamepad2 size={15} /> },
  { id: 'stats', label: '06 · 阅读统计与家长模式', icon: <BarChart3 size={15} /> },
  { id: 'xiaozhi', label: '07 · 小智 AI 联动 (MCP)', icon: <Bot size={15} /> },
  { id: 'oid', label: '08 · OID3 点读笔铺码制包', icon: <Printer size={15} /> },
  { id: 'ffmpeg-windows', label: '09 · 设置中心与 Win FFmpeg', icon: <Settings size={15} /> },
  { id: 'faq', label: '10 · 常见问题 FAQ', icon: <HelpCircle size={15} /> },
];

const CodeBlock: React.FC<{ title?: string; code: string }> = ({ title, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-800 my-4">
      <div className="bg-slate-950/80 px-4 py-2.5 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
          {title && <span className="ml-2 text-xs text-slate-400 font-mono">{title}</span>}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
        >
          {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
          {copied ? '已复制' : '复制'}
        </button>
      </div>
      <div className="p-4 overflow-x-auto custom-scrollbar">
        <pre className="text-xs sm:text-[13px] font-mono text-emerald-300 leading-relaxed">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
};

const SectionHeading: React.FC<{
  step: string;
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  accentClass?: string;
}> = ({ step, title, subtitle, icon, accentClass = 'bg-brand-100 text-brand-700' }) => (
  <div className="flex items-start gap-3.5 mb-6">
    <div className={`p-2.5 rounded-2xl shrink-0 ${accentClass}`}>{icon}</div>
    <div>
      <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-0.5">
        CHAPTER {step}
      </div>
      <h2 className="text-2xl sm:text-[1.65rem] font-extrabold text-slate-900 tracking-tight">
        {title}
      </h2>
      {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
    </div>
  </div>
);

const Guide: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [activeSection, setActiveSection] = useState<string>('modes');
  const [sourceTab, setSourceTab] = useState<'local' | 'webdav' | 'smb'>('local');
  const [shortcutTab, setShortcutTab] = useState<string>('reader');
  const [mcpCategory, setMcpCategory] = useState<string>('all');
  const [mcpQuery, setMcpQuery] = useState<string>('');
  const [faqQuery, setFaqQuery] = useState<string>('');
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>({ q1: true, q2: true });

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  // Support deep links like /guide?section=oid or /guide?section=ffmpeg-windows
  useEffect(() => {
    const target = searchParams.get('section');
    if (target) {
      const timer = setTimeout(() => {
        scrollToSection(target);
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  // Live Scroll Spy for sidebar TOC
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 }
    );

    TOC_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const filteredMcpTools = useMemo(() => {
    return MCP_TOOLS.filter((t) => {
      const catMatch = mcpCategory === 'all' || t.category === mcpCategory;
      const q = mcpQuery.trim().toLowerCase();
      const textMatch =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.capability.toLowerCase().includes(q) ||
        t.example.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [mcpCategory, mcpQuery]);

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (f) =>
        f.q.toLowerCase().includes(q) ||
        f.a.toLowerCase().includes(q) ||
        f.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [faqQuery]);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeShortcutGroup =
    SHORTCUT_GROUPS.find((g) => g.id === shortcutTab) || SHORTCUT_GROUPS[1];

  return (
    <div className="w-full pb-20">
      {/* ==================== GUIDE HERO HEADER ==================== */}
      <div className="bg-gradient-to-b from-slate-900 via-[#0d182d] to-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/15 border border-brand-400/30 text-brand-200 text-xs font-semibold mb-4">
                <Sparkles size={13} />
                官方完整使用手册 · 对应版本 v0.3.4
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3">
                呆呆阅读 Readio 使用说明
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                「听一句，读一页，让阅读听得见。」涵盖多书源接入、PDF 句词同步高亮、视频回看显字幕、遥控器快捷操作、小智 AI MCP 语音工具与 OID3 智能点读笔铺码全流程。
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => scrollToSection('oid')}
                className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <Printer size={15} />
                直达点读笔铺码
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('xiaozhi')}
                className="px-4 py-2 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-200 border border-indigo-400/30 text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <Bot size={15} />
                小智 AI 配置
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('ffmpeg-windows')}
                className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/30 text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <Cpu size={15} />
                Windows FFmpeg
              </button>
            </div>
          </div>

          {/* Mobile Horizontal Quick Jump Bar */}
          <div className="lg:hidden mt-7 -mx-4 px-4 overflow-x-auto custom-scrollbar">
            <div className="flex gap-2 pb-2 w-max">
              {TOC_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors border ${
                    activeSection === item.id
                      ? 'bg-brand-500 text-white border-brand-400'
                      : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MAIN 2-COLUMN DOCS LAYOUT ==================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Sticky Desktop Left Sidebar TOC */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-soft p-4">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-3">
                  目录导览
                </div>
                <nav className="space-y-1">
                  {TOC_ITEMS.map((item) => {
                    const active = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full text-left flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                          active
                            ? 'bg-brand-50 text-brand-700 ring-1 ring-brand-200/80'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }`}
                      >
                        <span className={active ? 'text-brand-600' : 'text-slate-400'}>
                          {item.icon}
                        </span>
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="bg-gradient-to-br from-brand-50 to-sky-50 rounded-2xl border border-brand-200/70 p-4 text-xs">
                <p className="font-bold text-brand-900 mb-1.5">需要下载客户端或交流资源？</p>
                <p className="text-brand-800/80 leading-relaxed mb-3">
                  获取全平台 v0.3.4 安装包，或关注小红书交流分级绘本与点读笔铺码经验。
                </p>
                <div className="flex flex-col gap-2">
                  <Link
                    to="/download"
                    className="w-full py-2 px-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-center transition-colors"
                  >
                    前往下载中心
                  </Link>
                  <Link
                    to="/about"
                    className="w-full py-2 px-3 rounded-xl bg-white hover:bg-brand-50 text-brand-700 border border-brand-200 font-semibold text-center transition-colors"
                  >
                    扫码关注小红书
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Documentation Body */}
          <div className="lg:col-span-9 space-y-14">
            {/* ==================== CHAPTER 01: MODES & NAMING ==================== */}
            <section id="modes" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
              <SectionHeading
                step="01"
                title="支持的媒体资源与六大核心模式"
                subtitle="书库扫描器自动识别并合并同目录下同名（不同后缀）的配套文件，自动过滤以 . 开头的隐藏文件/文件夹。"
                icon={<Layers size={22} />}
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7">
                {RESOURCE_MODES.map((m) => (
                  <div
                    key={m.mode}
                    className={`rounded-2xl p-4 border ${
                      m.highlight
                        ? 'border-brand-300 bg-brand-50/50 ring-1 ring-brand-100'
                        : 'border-slate-200/80 bg-slate-50/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11px] font-semibold text-brand-700 bg-white px-2 py-0.5 rounded-md border border-brand-200/70">
                        {m.combo}
                      </span>
                      {m.badge && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-600 text-white">
                          {m.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm mb-1">{m.mode}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{m.summary}</p>
                  </div>
                ))}
              </div>

              {/* Extensions Reference */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/70 mb-6">
                <h3 className="font-bold text-slate-800 text-sm mb-3">支持的文件扩展名参考</h3>
                <div className="space-y-2.5">
                  {SUPPORTED_EXTENSIONS.map((group) => (
                    <div key={group.label} className="flex flex-col sm:flex-row sm:items-center gap-2 text-xs">
                      <span className="font-bold text-slate-700 sm:w-28 shrink-0">{group.label}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((ext) => (
                          <span
                            key={ext}
                            className={`px-2 py-0.5 rounded-md border font-mono text-[11px] font-medium ${group.color}`}
                          >
                            {ext}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Directory Structure */}
              <div>
                <h3 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-2">
                  <FolderTree size={16} className="text-brand-600" />
                  推荐文件摆放与命名规范（同目录 + 主文件名一致）
                </h3>
                <CodeBlock
                  title="/English_Books/ 推荐目录结构"
                  code={`/English_Books/
├── .thumbs/
│   ├── folder.png                # 可选：自定义当前文件夹封面（支持 .png / .jpg / .jpeg）
│   └── Magic_Tree_House.png      # 可选：书籍/视频封面缩略图（打开后也会自动生成并缓存）
├── Magic_Tree_House.pdf          # 绘本/图书主文件
├── Magic_Tree_House.mp3          # 同名伴读音频
├── Magic_Tree_House.sync.json    # 音画同步文件（可自动生成或在编辑器中手动校准）
├── Magic_Tree_House.srt          # 可选：句子级字幕（用于一键自动生成句级 .sync.json）
├── Magic_Tree_House.json         # 可选：词级时间轴 JSON（优先用于生成词级 .sync.json）
├── .Magic_Tree_House_audio/      # 可选：点读笔铺码专用的「已切割音频」目录（含 .mp3 及可选 .txt/.srt）
├── Peppa_S01E01.mp4              # 视频文件
└── Peppa_S01E01.en.srt           # 外挂字幕（优先级：.en.srt > .en.vtt > .srt > .vtt > 其他语言）`}
                />
              </div>
            </section>

            {/* ==================== CHAPTER 02: LIBRARY & SOURCES ==================== */}
            <section id="sources" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
              <SectionHeading
                step="02"
                title="书库管理与多文件源配置"
                subtitle="主页顶部默认提供「最近阅读」「本地书库」「WebDAV 书库」，并支持点击 + 随时新增、编辑或删除自定义书源。"
                icon={<HardDrive size={22} />}
                accentClass="bg-emerald-100 text-emerald-700"
              />

              {/* Built-in sources cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 mb-7">
                {[
                  {
                    title: '最近阅读',
                    desc: '跨所有书源自动聚合最近阅读/观看的 30 条记录，直接展示阅读遍数、累计时长与续读进度，点击即续读。',
                  },
                  {
                    title: '本地书库',
                    desc: '默认本地路径占位，支持点击「选择」可视化挑选文件夹，也可按需新建多个自定义本地书库。',
                  },
                  {
                    title: 'WebDAV 书库',
                    desc: '兼容 OpenList、AList、坚果云、Nextcloud、群晖/威联通等，支持全家多设备共享同一套资源。',
                  },
                ].map((s) => (
                  <div key={s.title} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <h3 className="font-bold text-slate-900 text-sm mb-1.5">{s.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
                  </div>
                ))}
              </div>

              {/* 3 Source Types Tabs */}
              <div className="rounded-2xl border border-slate-200 overflow-hidden mb-6">
                <div className="flex flex-wrap bg-slate-50 border-b border-slate-200 p-1.5 gap-1.5">
                  {[
                    { id: 'local' as const, label: '① 本地路径（全平台）' },
                    { id: 'webdav' as const, label: '② WebDAV / OpenList（推荐）' },
                    { id: 'smb' as const, label: '③ SMB / NAS 共享' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSourceTab(t.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                        sourceTab === t.id
                          ? 'bg-white text-brand-700 shadow-sm ring-1 ring-slate-200'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <div className="p-5">
                  {sourceTab === 'local' && (
                    <div className="overflow-x-auto custom-scrollbar">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                            <th className="py-2.5 px-3 font-bold">平台</th>
                            <th className="py-2.5 px-3 font-bold">示例路径</th>
                            <th className="py-2.5 px-3 font-bold">平台注意事项</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          <tr>
                            <td className="py-3 px-3 font-bold text-slate-800 whitespace-nowrap">Windows</td>
                            <td className="py-3 px-3 font-mono text-brand-700">D:\Books\Readio</td>
                            <td className="py-3 px-3 text-slate-600">支持绝对路径（可直接粘贴带引号路径）；相对路径默认拼接到应用文档目录。</td>
                          </tr>
                          <tr>
                            <td className="py-3 px-3 font-bold text-slate-800 whitespace-nowrap">macOS</td>
                            <td className="py-3 px-3 font-mono text-brand-700">/Users/xxx/Documents/Readio</td>
                            <td className="py-3 px-3 text-slate-600">支持绝对路径或相对路径，也可通过「选择」按钮可视化选目录。</td>
                          </tr>
                          <tr>
                            <td className="py-3 px-3 font-bold text-slate-800 whitespace-nowrap">Android / TV</td>
                            <td className="py-3 px-3 font-mono text-brand-700">/storage/emulated/0/Readio</td>
                            <td className="py-3 px-3 text-slate-600">Android 11+ 首次访问外部存储会自动引导授予<strong>「所有文件访问权限」</strong>。</td>
                          </tr>
                          <tr className="bg-amber-50/40">
                            <td className="py-3 px-3 font-bold text-amber-900 whitespace-nowrap">iOS / iPadOS</td>
                            <td className="py-3 px-3 font-mono text-amber-800">DaiDaiBooks/分级绘本</td>
                            <td className="py-3 px-3 text-amber-900">受 iOS 沙盒限制，<strong>仅支持填写相对路径</strong>（自动映射到应用 Documents 目录，请勿填 <code className="font-mono">/</code> 开头绝对路径）。</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sourceTab === 'webdav' && (
                    <div className="space-y-4">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        兼容地址末尾带 <code className="font-mono">/</code> 或不带 <code className="font-mono">/</code>，支持 Basic Auth 鉴权。推荐家庭用户通过 <strong>OpenList / AList</strong> 挂载阿里云盘、夸克、NAS 等，让电视、平板、电脑共享同一套绘本与视频库。
                      </p>
                      <CodeBlock
                        title="WebDAV 填写示例"
                        code={`地址：https://example.com/dav/books   或   http://192.168.1.10:5244/dav
用户名：admin（可选）
密码：123456（可选）`}
                      />
                      <div className="bg-cyan-50/80 border border-cyan-200 rounded-2xl p-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                          <h4 className="font-bold text-cyan-900 text-xs flex items-center gap-1.5">
                            <Wifi size={15} />
                            小白推荐：用 OpenList 一键挂载网盘
                          </h4>
                          <a
                            href="https://doc.oplist.org/guide"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold text-cyan-700 hover:text-cyan-900"
                          >
                            查看 OpenList 官方指南 <ExternalLink size={12} />
                          </a>
                        </div>
                        <ol className="list-decimal ml-4 text-xs text-cyan-900/90 space-y-1 leading-relaxed">
                          <li>在安卓盒子、平板或电脑/NAS 上安装并运行 OpenList。</li>
                          <li>按向导添加常用网盘账号并开启 WebDAV 访问入口（通常为 <code className="font-mono">/dav</code>）。</li>
                          <li>将地址与账号密码粘贴进 Readio 的 WebDAV 书源即可流畅阅读绘本与播放视频。</li>
                        </ol>
                      </div>
                    </div>
                  )}

                  {sourceTab === 'smb' && (
                    <div className="space-y-4">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        支持群晖、威联通、Windows 文件夹共享、路由器共享等。直接粘贴 Windows UNC 路径（如 <code className="font-mono bg-slate-100 px-1 rounded">\\192.168.1.10\books</code>）会自动转换为 <code className="font-mono bg-slate-100 px-1 rounded">smb://</code> 地址。
                      </p>
                      <CodeBlock
                        title="SMB / NAS 填写示例"
                        code={`地址：smb://192.168.1.10/Public/books
用户名：reader  （也支持 DOMAIN\\user 或 user@DOMAIN 格式）
密码：123456`}
                      />
                      <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start gap-2.5 text-xs text-amber-800">
                        <AlertTriangle size={16} className="shrink-0 mt-0.5 text-amber-600" />
                        <p>
                          <strong>注意：</strong>视频精听模式<strong>暂不支持直接播放 SMB 共享视频</strong>。如需观看 NAS 中的动画与课程视频，建议在 NAS 开启 <strong>WebDAV</strong>（或使用 OpenList / AList 挂载）或放入本地书库。
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Address cleaning + Grid UX */}
              <div className="grid md:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2">
                  <h4 className="font-bold text-slate-900 text-sm">地址栏智能清洗 & 诊断弹窗</h4>
                  <p className="text-slate-600 leading-relaxed">
                    地址栏失焦或提交时自动去除首尾空格、零宽字符/换行符、外层引号及中文前缀（如 <code className="font-mono">WebDAV地址：</code>），自动全角转半角、校准协议头（<code className="font-mono">webdav://</code> → <code className="font-mono">http://</code>），并提取 URL 内嵌的 <code className="font-mono">user:pass@</code> 自动填入账号密码。
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    连接遇到 401/403/404/超时/证书错误时，弹出不会自动消失的结构化诊断弹窗，明确给出原因与排查建议，支持一键复制完整错误报告。
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-2">
                  <h4 className="font-bold text-slate-900 text-sm">书库自适应网格 & 焦点记忆</h4>
                  <ul className="space-y-1.5 text-slate-600 leading-relaxed list-disc ml-4">
                    <li>竖屏 <strong>3 列</strong>、横屏/电视端 <strong>5 列</strong>；文件夹始终置顶，支持按<strong>名称</strong>或<strong>时间</strong>排序。</li>
                    <li>封面左上角展示<strong>已读/已看遍数与累计时长</strong>，底部展示进度条、页码/音视频进度及文件组合标签（如 <code className="font-mono">PDF + MP3 + Sync</code>）。</li>
                    <li>重启自动恢复上次使用的书源、目录与焦点卡片；返回书库自动聚焦回刚打开的书籍或目录。</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* ==================== CHAPTER 03: PDF READER & SYNC ==================== */}
            <section id="reader" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
              <SectionHeading
                step="03"
                title="PDF 绘本阅读与音画同步（ReaderPage）"
                subtitle="智能双页拼屏、v2 页/句/词三级同步高亮、一键自动对齐、点按查词发音、盲听遮字与互动跳转绘本。"
                icon={<BookOpen size={22} />}
              />

              {/* Dual-page & v2 Sync */}
              <div className="space-y-6">
                <div className="p-4 rounded-2xl bg-brand-50/50 border border-brand-200/70 text-xs text-slate-700 leading-relaxed">
                  <strong className="text-brand-900">智能双页拼屏 & 自适应图标：</strong>
                  竖屏始终流畅单页翻阅；横屏/大屏自动分析每页宽高比——<strong>第 1 页（封面）</strong>、<strong>横版宽幅插画页</strong>与<strong>含跳转链接的互动页</strong>自动单页居中，连续两页竖版自动拼为双页展开。角落返回与菜单图标根据画面背景明暗自动切换黑/白色。
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-2 flex items-center gap-2">
                    <FileJson size={18} className="text-brand-600" />
                    .sync.json v2 三级同步精度（向下兼容 v1）
                  </h3>
                  <div className="grid sm:grid-cols-3 gap-3 mb-3 text-xs">
                    {[
                      { type: 'page', title: '页级同步', desc: '音频播到对应时间自动翻页；手动翻页或拖动进度条时音频双向跳转。' },
                      { type: 'sentence', title: '句子级同步', desc: '播放时同步高亮当前正在朗读的整句文字，聚焦整句理解。' },
                      { type: 'word', title: '单词级同步', desc: '在句子高亮基础上实时逐词精准跟随高亮，辅助孩子指读与跟读。' },
                    ].map((lvl) => (
                      <div key={lvl.type} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                        <span className="font-mono text-[11px] font-bold text-brand-700 bg-brand-100 px-2 py-0.5 rounded">
                          {lvl.type}
                        </span>
                        <div className="font-bold text-slate-800 mt-2 mb-1">{lvl.title}</div>
                        <p className="text-slate-600 leading-relaxed">{lvl.desc}</p>
                      </div>
                    ))}
                  </div>

                  <CodeBlock
                    title="book.sync.json v2 格式示例（词级同步）"
                    code={`{
  "sync": {
    "version": 2,
    "type": "word",
    "pages": [
      {
        "index": 1,
        "startMs": 0,
        "endMs": 4824,
        "sentences": [
          {
            "startMs": 200,
            "endMs": 4500,
            "text": "Hello world.",
            "words": [
              { "word": "Hello", "startMs": 200, "endMs": 1200 },
              { "word": "world.", "startMs": 1300, "endMs": 4500 }
            ]
          }
        ]
      }
    ]
  }
}`}
                  />
                </div>

                {/* Auto Generate & Manual Editor */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl border border-emerald-200 bg-emerald-50/40 space-y-2 text-xs">
                    <div className="font-bold text-emerald-900 text-sm flex items-center gap-1.5">
                      <Sparkles size={16} className="text-emerald-600" />
                      ① 一键自动生成 .sync.json（推荐）
                    </div>
                    <p className="text-slate-700 leading-relaxed">
                      点击右上角 <span className="kbd-cap">⋮</span> → <strong>「编辑音频同步」</strong>。当同时满足：① 尚无 <code className="font-mono">.sync.json</code>；② PDF 含文本层；③ 同目录有同名 <code className="font-mono">.srt</code> 或词级 <code className="font-mono">.json</code>（两者并存优先词级）时，系统自动弹窗提示一键生成。
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      后台独立线程自动重组文本阅读顺序（兼容多栏与漫画气泡）、动态规划对齐，并调用 <strong>FFmpeg 静音检测</strong>将页面分割线精准吸附至静音停顿处。
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl border border-amber-200 bg-amber-50/40 space-y-2 text-xs">
                    <div className="font-bold text-amber-900 text-sm flex items-center gap-1.5">
                      <Edit3 size={16} className="text-amber-600" />
                      ② 4:2:1 三栏波形时间轴编辑器（SyncManagerPage）
                    </div>
                    <ul className="space-y-1.5 text-slate-700 leading-relaxed list-disc ml-4">
                      <li>上方横向展示 3 页真实渲染 PDF，中部展示完整音频波形与可拖拽起止竖线，下方控制播放与保存。</li>
                      <li>顶部显示精度徽章（<code className="font-mono">词级同步</code> / <code className="font-mono">句子级同步</code>），可查看当前页句词明细；波形支持缩放且拖拽竖线时自动锁定不漂移。</li>
                      <li><strong>智能写回：</strong>本地覆盖、WebDAV <code className="font-mono">PUT</code> 上传、SMB 远端写入；远端无写权限时自动弹出<strong>「保存到本地 / 另存为…」</strong>。</li>
                    </ul>
                  </div>
                </div>

                {/* 4 Reader Power Features */}
                <div className="grid sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <Volume2 size={16} className="text-brand-600" />
                      点按查词与英美发音
                    </h4>
                    <p className="text-slate-600 leading-relaxed">
                      桌面端悬停高亮英文词，单击弹出查词卡片（内置 4 万词词典 + 智能还原复数 <code className="font-mono">-s/-es/-ies/-ves</code>、所有格、过去式 <code className="font-mono">-ed</code>、进行时 <code className="font-mono">-ing</code>）。支持 <strong>英音 UK / 美音 US</strong> 一键切换：本地缓存 → 在线有道语音缓存 → 离线自动降级系统原生 TTS；伴读暂停时自动朗读，播放中查词不打断、点发音自动暂停伴读。
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <EyeOff size={16} className="text-amber-600" />
                      听力盲听遮字模式
                    </h4>
                    <p className="text-slate-600 leading-relaxed">
                      在<strong>「设置 → 听力设置」</strong>开启。进入绘本（第 1 页封面除外）后英文自动被圆角遮字胶囊隐藏，专注练耳朵；点击胶囊伴随光爆动效揭开文字，支持选择<strong>连锁显示该页所有单词（默认）</strong>或<strong>只显示点击单词</strong>。
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <Link2 size={16} className="text-indigo-600" />
                      交互式 PDF 页面跳转链接
                    </h4>
                    <p className="text-slate-600 leading-relaxed">
                      自动高亮页内跳转链接并在右上角显示序号（如 <code className="font-mono">1/3</code>），互动页自动单页显示、隐藏底部音频条并防线性误翻。支持鼠标/触屏点击或方向键二维选框确定跳转；左上角出现<strong>「返回第 X 页」</strong>胶囊（最多记 50 步，<span className="kbd-cap">Backspace</span> 返回）；同步音频播至页末自动暂停等待选择分支，跳转后自动续播。
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <Sparkles size={16} className="text-rose-500" />
                      倍速调节 & 自动连读下一本
                    </h4>
                    <p className="text-slate-600 leading-relaxed">
                      点击底部倍速标签（如 <code className="font-mono">x1.0</code>）可在 <strong>0.4x ~ 2.0x</strong> 以 <code className="font-mono">0.1</code> 步进调节，或点选 <code className="font-mono">0.5x / 0.8x / 1.0x / 1.2x / 1.5x / 2.0x</code> 快捷档位（全局记忆）。读至末页续翻或音频自然播完，弹出带下本封面的 <strong>5 秒倒计时面板</strong>（重读 / 取消 / 立即下一本）。
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* ==================== CHAPTER 04: VIDEO & AUDIO LISTENING ==================== */}
            <section id="media" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
              <SectionHeading
                step="04"
                title="视频精听与音频精听模式"
                subtitle="将原版动画、英文课程与有声书变成高效可互动的精听课堂。"
                icon={<Film size={22} />}
                accentClass="bg-rose-100 text-rose-700"
              />

              <div className="grid lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-5">
                  <div className="p-5 rounded-2xl border border-rose-200/80 bg-rose-50/35 space-y-3 text-xs">
                    <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                      <Film size={18} className="text-rose-600" />
                      视频精听模式（VideoSentencePage）
                    </h3>
                    <p className="text-slate-600">
                      支持<strong>本地书库</strong>与 <strong>WebDAV</strong> 书源，覆盖 17 种常见视频格式：
                    </p>
                    <ul className="space-y-2 text-slate-700 leading-relaxed list-disc ml-4">
                      <li>
                        <strong>字幕自动加载与内嵌提取：</strong>外挂优先级 <code className="font-mono bg-white px-1 rounded">.en.srt &gt; .en.vtt &gt; .srt &gt; .vtt &gt; 其他语言</code>；无外挂时自动调用 FFprobe / FFmpeg 提取内嵌英文字幕轨。
                      </li>
                      <li>
                        <strong>「回看显字幕」（默认强烈推荐）vs「开启字幕」：</strong>顶部一键切换。默认正常播放隐藏字幕训练盲听，按左键或双击左侧回退一句时才浮现该句台词，播完自动淡出。
                      </li>
                      <li>
                        <strong>字幕点词查词：</strong>点击字幕英文词自动暂停并弹出查词与英美发音卡，关闭自动恢复播放。
                      </li>
                      <li>
                        <strong>按句精听 & 截帧封面：</strong>短按左右键或双击左/右 1/3 按句跳转（无字幕 ±5s）；长按连续 <strong>±15s</strong>；支持 <code className="font-mono">0.4x~2.0x</code> 独立倍速、自动下一集 5 秒倒计时，桌面端按 <span className="kbd-cap">Ctrl + S</span> / <span className="kbd-cap">Cmd + S</span> 随时截取当前帧作为书库封面。
                      </li>
                    </ul>
                  </div>

                  <div className="p-5 rounded-2xl border border-sky-200/80 bg-sky-50/35 space-y-3 text-xs">
                    <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                      <Headphones size={18} className="text-sky-600" />
                      音频精听模式（AudioSentencePage）
                    </h3>
                    <ul className="space-y-2 text-slate-700 leading-relaxed list-disc ml-4">
                      <li>
                        <strong>字幕交互模式（同名 .srt）：</strong>页面 80% 区域显示全篇滚动字幕，当前句居中高亮，点任意句即刻跳转播放。
                      </li>
                      <li>
                        <strong>静音分句 + 波形模式（无 .srt）：</strong>首次打开自动 FFmpeg 静音检测（<code className="font-mono">-35 dB / 0.3s</code>）并缓存 <code className="font-mono">.sentences.json</code> 与 <code className="font-mono">.wave.json</code>，进度条标注每句刻度竖线。
                      </li>
                      <li>
                        <strong>逐句播放开关（默认开启）：</strong>播完当前句自动停顿方便跟读复述；支持上一句 / 播放暂停 / 重复本句 / 下一句及 <code className="font-mono">0.4x~2.0x</code> 倍速，完整适配电视遥控器焦点。
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-4">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white p-2">
                    <img
                      src="images/feature-listening-video.jpg"
                      alt="视听精听与盲听遮字示意"
                      className="w-full h-auto rounded-xl object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900 p-2">
                    <img
                      src="images/screenshot-4.png"
                      alt="音频静音分句精听实机界面"
                      className="w-full h-auto rounded-xl object-cover"
                    />
                    <p className="text-[11px] text-slate-400 text-center mt-2 pb-0.5 font-mono">
                      AudioSentencePage 实机界面：静音分句波形 + 逐句播放
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* ==================== CHAPTER 05: SHORTCUTS ==================== */}
            <section id="shortcuts" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
              <SectionHeading
                step="05"
                title="遥控器 / 键盘 / 鼠标 / 触屏操作速查"
                subtitle="全页面深度适配大屏电视遥控器方向键焦点、桌面键鼠与移动触屏手势。"
                icon={<Gamepad2 size={22} />}
                accentClass="bg-violet-100 text-violet-700"
              />

              {/* Interactive Page Tabs */}
              <div className="flex flex-wrap gap-2 mb-5">
                {SHORTCUT_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setShortcutTab(g.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                      shortcutTab === g.id
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {g.title}
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-slate-200 overflow-hidden">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <span className="font-bold text-slate-800 text-sm">{activeShortcutGroup.title}</span>
                  <span className="text-[11px] font-mono text-slate-400">{activeShortcutGroup.subtitle}</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {activeShortcutGroup.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 hover:bg-slate-50/70 transition-colors"
                    >
                      <div className="sm:w-64 shrink-0 flex flex-wrap items-center gap-1.5">
                        {item.keys.map((k) => (
                          <kbd key={k} className="kbd-cap">
                            {k}
                          </kbd>
                        ))}
                        {item.context && (
                          <span className="text-[11px] text-slate-400 font-medium">
                            ({item.context})
                          </span>
                        )}
                      </div>
                      <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {item.effect}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* ==================== CHAPTER 06: STATS & PARENT MODE ==================== */}
            <section id="stats" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
              <SectionHeading
                step="06"
                title="阅读统计仪表盘与家长测试模式"
                subtitle="点击书库主页右上角柱状图图标进入「阅读统计」，所有数据安全存储在本地 SQLite 数据库中。"
                icon={<BarChart3 size={22} />}
                accentClass="bg-amber-100 text-amber-700"
              />

              <div className="grid md:grid-cols-2 gap-5">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 text-xs">
                  <h3 className="font-bold text-slate-900 text-sm">📊 阅读统计仪表盘核心能力</h3>
                  <ul className="space-y-2 text-slate-600 leading-relaxed list-disc ml-4">
                    <li>
                      <strong>防误触有效会话规则：</strong>单次有效阅读/观看时长 <strong>≥ 15 秒</strong> 才计入有效次数；视频观看进度达 <strong>≥ 95%</strong> 计为看完 1 遍并重置续播点。
                    </li>
                    <li>
                      <strong>核心 KPI 指标卡：</strong>今日 / 本周 / 本月 / 今年累计阅读时长与次数、<strong>连续阅读天数</strong>、<strong>本周平均每次时长</strong>。
                    </li>
                    <li>
                      <strong>多维度双柱趋势图：</strong>支持切换查看<strong>最近 7 天 / 最近 7 周 / 最近 7 月 / 最近 7 年</strong>时长与次数对比。
                    </li>
                    <li>
                      <strong>阅读排行榜：</strong>自动统计<strong>累计时长 Top 10</strong> 与<strong>读完次数 Top 10</strong>。
                    </li>
                  </ul>
                </div>

                <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3 text-xs">
                  <h3 className="font-bold text-amber-900 text-sm flex items-center gap-2">
                    <ShieldCheck size={17} className="text-amber-600" />
                    家长测试模式（调试绘本不污染数据）
                  </h3>
                  <p className="text-amber-900/90 leading-relaxed">
                    在<strong>「设置 → 家长模式 → 家长测试模式」</strong>中开启后：
                  </p>
                  <div className="px-3.5 py-2 rounded-xl bg-amber-500 text-white font-bold text-center shadow-sm">
                    家长测试模式：不记录历史，不计入统计
                  </div>
                  <p className="text-amber-800/90 leading-relaxed">
                    进入 PDF 绘本或视频播放页时顶部会显示醒目提示条，期间所有翻页、试听、铺码测试都不会写入「最近阅读」，也不会影响孩子的学习时长与进度统计。
                  </p>
                </div>
              </div>
            </section>

            {/* ==================== CHAPTER 07: XIAOZHI AI MCP ==================== */}
            <section id="xiaozhi" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
              <SectionHeading
                step="07"
                title="小智 AI 联动（MCP 协议扩展）"
                subtitle="内置 Model Context Protocol (MCP) 客户端，无缝对接小智 AI 语音硬件与智能体，打造孩子的专属 AI 伴读外教。"
                icon={<Bot size={22} />}
                accentClass="bg-indigo-100 text-indigo-700"
              />

              <div className="grid lg:grid-cols-12 gap-6 items-center mb-7">
                <div className="lg:col-span-7 space-y-3">
                  <h3 className="font-bold text-slate-900 text-sm">3 步完成小智 AI 快速配置</h3>
                  <ol className="space-y-3 text-xs text-slate-700">
                    <li className="flex gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0">
                        1
                      </span>
                      <div className="leading-relaxed">
                        打开小智 AI 控制台（<code className="font-mono text-indigo-700">xiaozhi.me</code>），在智能体详情页开启 <strong>MCP 扩展</strong>，复制专属 WebSocket 接入点地址（形如 <code className="font-mono break-all text-indigo-700">wss://api.xiaozhi.me/mcp/?token=YOUR_TOKEN</code>）。
                      </div>
                    </li>
                    <li className="flex gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0">
                        2
                      </span>
                      <div className="leading-relaxed">
                        在呆呆阅读进入<strong>「设置 → 小智 AI 联动 → MCP 配置」</strong>，粘贴接入点地址并点击「保存」与「连接」（同时打开右上角主开关）。
                      </div>
                    </li>
                    <li className="flex gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                      <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center shrink-0">
                        3
                      </span>
                      <div className="leading-relaxed">
                        状态灯变绿显示<strong>「已连接」</strong>即可语音互动！配置页左侧可查看/按等级过滤/复制通讯日志；右侧实时展示作品上下文、智能识别的章节目录（融合原生 PDF 书签大纲 + OCR 模糊章节识别）及当前页文本/台词。
                      </div>
                    </li>
                  </ol>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden border border-indigo-100 shadow-sm bg-white p-2">
                    <img
                      src="images/feature-xiaozhi-ai.jpg"
                      alt="小智 AI MCP 语音伴读示意"
                      className="w-full h-auto rounded-xl object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* 16 MCP Tools Explorer */}
              <div className="rounded-2xl border border-slate-200 overflow-hidden">
                <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">
                      内置 MCP 语音工具清单（共 {MCP_TOOLS.length} 项）
                    </h3>
                    <p className="text-[11px] text-slate-500">支持按分类筛选或搜索工具名与语音指令</p>
                  </div>
                  <div className="relative sm:w-56">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={mcpQuery}
                      onChange={(e) => setMcpQuery(e.target.value)}
                      placeholder="搜索工具或语音示例..."
                      className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
                    />
                  </div>
                </div>

                <div className="px-4 py-2.5 bg-white border-b border-slate-100 flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: `全部 (${MCP_TOOLS.length})` },
                    { id: 'status', label: '阅读状态与简介' },
                    { id: 'content', label: '页面与章节文本' },
                    { id: 'tutor', label: '生词 / 语法 / 查词朗读' },
                    { id: 'media', label: '音视频字幕' },
                    { id: 'control', label: '语音翻页控制' },
                  ].map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setMcpCategory(c.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors ${
                        mcpCategory === c.id
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>

                <div className="overflow-x-auto custom-scrollbar">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50/70 text-slate-500 border-b border-slate-200">
                        <th className="py-2.5 px-4 font-bold">工具名称</th>
                        <th className="py-2.5 px-4 font-bold">核心能力</th>
                        <th className="py-2.5 px-4 font-bold">语音交互示例</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredMcpTools.map((tool) => (
                        <tr key={tool.name} className="hover:bg-indigo-50/30 transition-colors">
                          <td className="py-2.5 px-4 font-mono font-semibold text-indigo-700 whitespace-nowrap">
                            {tool.name}
                          </td>
                          <td className="py-2.5 px-4 text-slate-700 leading-relaxed min-w-[240px]">
                            {tool.capability}
                          </td>
                          <td className="py-2.5 px-4 text-slate-500 italic whitespace-nowrap">
                            {tool.example}
                          </td>
                        </tr>
                      ))}
                      {filteredMcpTools.length === 0 && (
                        <tr>
                          <td colSpan={3} className="py-6 text-center text-slate-400">
                            未找到匹配的 MCP 工具，请尝试更换关键词。
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* ==================== CHAPTER 08: OID3 READING PEN CODING ==================== */}
            <section id="oid" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-8">
              <SectionHeading
                step="08"
                title="OID3 智能点读笔铺码与点读包制作"
                subtitle="将电子绘本一键制作成实体点读纸质书 PDF + 配套点读包，打通“电子共读”与“纸质点读”完整闭环。"
                icon={<Printer size={22} />}
                accentClass="bg-emerald-100 text-emerald-700"
              />

              {/* Entry Banner + Illustration */}
              <div className="grid lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 space-y-2 leading-relaxed">
                    <p>
                      <strong>使用入口：</strong>推荐在<strong>本地书库</strong>中将 PDF 与配套音频/字幕放于同一文件夹；打开绘本 PDF 后，点击右上角菜单 <span className="kbd-cap">⋮</span> → <strong>「一键自动铺码」</strong> 即可启动。
                    </p>
                    <p>
                      <strong>工程自动保存与续编：</strong>铺码工程保存在同目录隐藏文件夹 <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-emerald-200">.书籍名_oid_workspace/</code> 下（含 <code className="font-mono">project.json</code> 与 <code className="font-mono">audio/</code>）。再次进入优先提示<strong>「载入现有工程」</strong>（恢复停留页与单/双面视图）或<strong>「重新配置生成」</strong>。
                    </p>
                  </div>

                  {/* 6 Pre-check indicators */}
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm mb-2.5">
                      1. 前置资源自动检测（6 项检测指标）
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
                      {[
                        { t: 'PDF 文本层', d: '检测是否含可选中/提取的文字层，决定能否按句或按文本区域自动建框。' },
                        { t: '配套音频 (书籍名.mp3)', d: '同目录同名完整朗读音频，开启「自动执行音频切割」的前提。' },
                        { t: '已切割音频 (.书籍名_audio/)', d: '存放现成单句/单页 .mp3，同时检测同名 .txt/.srt 决定自动对齐或全手动。' },
                        { t: '同步文件 (.sync.json)', d: '页面级或句子级音画对齐文件，辅助精准切分每页音频。' },
                        { t: '句子级时间轴 (.srt)', d: '带每句起止时间与台词的字幕文件。' },
                        { t: '单词级时间轴 (.json)', d: 'WhisperX 等词级 JSON；与 .srt 并存时优先使用，定位更精准。' },
                      ].map((c, idx) => (
                        <div key={c.t} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                          <div className="font-bold text-slate-800 mb-0.5">
                            <span className="text-emerald-600 font-mono mr-1">0{idx + 1}.</span>
                            {c.t}
                          </div>
                          <p className="text-slate-600 leading-relaxed">{c.d}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl overflow-hidden border border-emerald-100 shadow-sm bg-white p-2">
                    <img
                      src="images/feature-oid-pen.jpg"
                      alt="OID3 点读笔铺码与 CMYK 分色示意"
                      className="w-full h-auto rounded-xl object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Interactive Scenario Advisor (A~G) */}
              <div>
                <h3 className="font-bold text-slate-900 text-base mb-3">
                  2. 资源与铺码模式选型指南（场景 A ~ G）
                </h3>
                <OidModeAdvisor />
              </div>

              {/* 2 Audio Sources Comparison + 3 Auto Coding Modes */}
              <div className="grid md:grid-cols-2 gap-4 text-xs">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                  <h4 className="font-bold text-slate-900 text-sm">两种音频来源特性对比</h4>
                  <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1">
                    <div className="font-bold text-brand-700">自动执行音频切割（整段 书籍名.mp3）</div>
                    <p className="text-slate-600 leading-relaxed">
                      初始化采用 FFmpeg 静音检测（<code className="font-mono">-30dB / 0.15s</code>）与 8kHz PCM 波形提取；设计器内全程<strong>虚拟区间即时试听</strong>、零等待不产碎片，导出时统一物理切片并清理旧文件；专属显示<strong>底部波形切割微调条</strong>。
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1">
                    <div className="font-bold text-emerald-700">使用已切割音频（.书籍名_audio/）</div>
                    <p className="text-slate-600 leading-relaxed">
                      直接复用现成独立 <code className="font-mono">.mp3</code>，<strong>全程免 FFmpeg</strong>（Windows 未配 FFmpeg 也可直接完成铺码与导出）；隐藏底部波形条，画布空间更大。
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                  <h4 className="font-bold text-slate-900 text-sm">三种自动铺码方案 & 容错码值参数</h4>
                  <ul className="space-y-2 text-slate-700 leading-relaxed">
                    <li>
                      <strong className="text-slate-900">• 每个句子铺一个码（分级读物首选）：</strong>
                      适合牛津树、RAZ、海尼曼等；支持<strong>跨行/多栏智能拆框并共用同一 OID 码值</strong>，点任意一行都播同一句。
                    </li>
                    <li>
                      <strong className="text-slate-900">• 整页所有文本部分铺一个码（护图按页点读）：</strong>
                      每页文字合为一框，插画区域保持干净无码点干扰。
                    </li>
                    <li>
                      <strong className="text-slate-900">• 整页铺一个码（低龄绘本 & 扫描版首选）：</strong>
                      全页覆盖铺码，点插画、人物、留白处均可发声。
                    </li>
                  </ul>
                  <div className="pt-2 border-t border-slate-200 text-slate-600 space-y-1">
                    <p>
                      <strong>文字扩充（小 / 中默认 / 大）：</strong>向外放大文字包围盒提升点击容错率，逐句模式按中线自动裁切<strong>确保相邻框绝不重叠</strong>。
                    </p>
                    <p>
                      <strong>起始码值（支持 🎲 随机）：</strong>内置三笔通用合规校验，有效区间 <code className="font-mono font-bold text-emerald-700">67112992 ~ 100650000</code>（兼容毛毛虫/小蝌蚪/JoJo 通用锚点）。
                    </p>
                  </div>
                </div>
              </div>

              {/* 4-Panel Visual Designer */}
              <div>
                <h3 className="font-bold text-slate-900 text-base mb-3">
                  3. 可视化铺码设计器（OidOverlayEditorPage 四区工作台）
                </h3>
                <p className="text-xs text-slate-500 mb-3">
                  各区域分隔线均可拖拽调整宽/高并自动记忆，双击分隔线一键恢复默认尺寸；按 <span className="kbd-cap">Ctrl + S</span> 随时保存。
                </p>
                <div className="grid sm:grid-cols-2 gap-3.5 text-xs">
                  {[
                    {
                      zone: '左侧 · 音频切片列表',
                      color: 'border-sky-200 bg-sky-50/40',
                      text: '展示全量音频（含未匹配文本的 未使用xxx.mp3）与迷你波形，点击定位试听；支持直接拖拽至已有框替换绑定或拖入空白处自动建框。多框共用同音频自动按 码1+码2.mp3 命名（单文件最多 10 码分桶，导出内容去重不增体积）。',
                    },
                    {
                      zone: '中央 · 单/双面 PDF 铺码画布',
                      color: 'border-emerald-200 bg-emerald-50/40',
                      text: '支持单/双面视图切换、翻页、添框/复制/删除、一键连续重排码值。空白处按住鼠标自由画框、拖四角调尺寸，双面视图下可直接将铺码框跨页拖拽至相邻对页。',
                    },
                    {
                      zone: '底部 · 整条音频波形切割微调条',
                      color: 'border-amber-200 bg-amber-50/40',
                      text: '仅「自动执行音频切割」模式显示。选中音频居中占 50%，左右各 25% 展示前后相邻句与字幕；拖动起止线松手触发 240ms 静音边界精准吸附；支持拖动黄色光标一键一分为二，删除时可选「并入前一条 / 并入后一条 / 直接删除」。',
                    },
                    {
                      zone: '右侧 · 铺码微调检查器',
                      color: 'border-indigo-200 bg-indigo-50/40',
                      text: '精确查看与修改选中铺码框的 OID 码值、关联文本与音频起止时间；亦支持将左侧音频直接拖入检查器音频卡片完成快速绑定。',
                    },
                  ].map((panel) => (
                    <div key={panel.zone} className={`p-4 rounded-2xl border ${panel.color}`}>
                      <div className="font-bold text-slate-900 mb-1.5">{panel.zone}</div>
                      <p className="text-slate-600 leading-relaxed">{panel.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Export Options Table + Printing Recipes */}
              <div className="space-y-4">
                <h3 className="font-bold text-slate-900 text-base">
                  4. 导出铺码 PDF、印刷分色建议与三笔点读包
                </h3>
                <div className="overflow-x-auto custom-scrollbar rounded-2xl border border-slate-200">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                        <th className="py-3 px-4 font-bold whitespace-nowrap">导出选项</th>
                        <th className="py-3 px-4 font-bold">可选值与技术说明</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {OID_EXPORT_OPTIONS.map((opt) => (
                        <tr key={opt.name} className="hover:bg-slate-50/70">
                          <td className="py-3 px-4 font-bold text-slate-800 whitespace-nowrap align-top">
                            <div>{opt.name}</div>
                            {opt.highlight && (
                              <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                {opt.highlight}
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-slate-600 leading-relaxed">{opt.values}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 3 Printing Recipes */}
                <div className="grid md:grid-cols-3 gap-3.5 text-xs">
                  <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200">
                    <div className="font-bold text-emerald-900 mb-1.5">🖨️ 图文店 / 彩色激光快印（推荐）</div>
                    <p className="text-emerald-950/80 leading-relaxed">
                      选<strong>图码合一 + CMYK 零 K 去黑 + 600 DPI + 2×2 码点</strong>。务必提醒商家打印时<strong>关闭色彩管理 / 保留原始 CMYK 分色（勿转 RGB）</strong>，确保黑碳粉仅用于码点层。
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-sky-50/60 border border-sky-200">
                    <div className="font-bold text-sky-900 mb-1.5">🏭 专业胶印 / 双次套印</div>
                    <p className="text-sky-950/80 leading-relaxed">
                      选<strong>图码分离 + 开启去黑</strong>，将 <code className="font-mono">书籍部分(k=0).pdf</code> 与 <code className="font-mono">码点部分(只有k).pdf</code> 交付印厂分版精准套印。
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200">
                    <div className="font-bold text-amber-900 mb-1.5">🏠 家用彩色喷墨机测试</div>
                    <p className="text-amber-950/80 leading-relaxed">
                      需使用带<strong>颜料黑墨水</strong>（可吸收红外光）且支持独立黑墨通道的机型；识别不灵敏时可尝试将码点调为 <strong>3×3</strong> 并勾选「图码合一 + 去黑」。
                    </p>
                  </div>
                </div>

                {/* Output File Naming + Activation note */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs space-y-2 text-slate-600 leading-relaxed">
                  <div className="font-bold text-slate-800">导出文件名对照与体验激活说明</div>
                  <ul className="space-y-1 font-mono text-[11px] text-slate-700">
                    <li>• 图码合一 PDF：书籍名_铺码(图码合一).pdf</li>
                    <li>• 图码分离 + 去黑：书籍名_铺码(图码分离)_书籍部分(k=0).pdf + 书籍名_铺码(图码分离)_码点部分(只有k).pdf</li>
                    <li>• 图码分离（关闭去黑）：书籍名_铺码(图码分离).pdf（码点依然严格纯 K 通道）</li>
                    <li>• 点读包：书籍名.bnl（毛毛虫） / 书籍名.nob（小蝌蚪） / 书籍名.bnf（JoJo）</li>
                  </ul>
                  <p className="pt-1 text-slate-500">
                    导出完成后桌面端支持一键「打开输出文件夹」。注：导出铺码 PDF 与点读包属于高级用户体验功能，首次导出时需复制弹窗中的 8 位本机设备码并提供小红书 ID 获取专属体验验证码完成激活（前往{' '}
                    <Link to="/about" className="text-brand-600 font-semibold underline">
                      关于页扫码联系
                    </Link>
                    ）。
                  </p>
                </div>
              </div>
            </section>

            {/* ==================== CHAPTER 09: SETTINGS & WINDOWS FFMPEG ==================== */}
            <section id="ffmpeg-windows" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-6">
              <SectionHeading
                step="09"
                title="设置中心 & Windows 外置 FFmpeg 配置（必读）"
                subtitle="点击书库主页右上角齿轮图标进入「设置」，统一管理缓存、FFmpeg、小智 MCP、听力盲听、家长模式与词典发音。"
                icon={<Settings size={22} />}
                accentClass="bg-sky-100 text-sky-700"
              />

              {/* Highlighted Windows FFmpeg Box */}
              <div className="rounded-2xl bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-50/70 border-2 border-blue-200 p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <h3 className="font-extrabold text-blue-950 text-base flex items-center gap-2">
                    <Cpu size={20} className="text-blue-600" />
                    🪟 Windows 端外置 FFmpeg 配置指南
                  </h3>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold w-fit">
                    Android / iOS / macOS 已内置开箱即用
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-blue-900/90 leading-relaxed mb-4">
                  Windows 端严格使用外置 FFmpeg / FFprobe（涉及音频波形生成、音频静音分句、自动同步静音检测、视频内嵌字幕提取、铺码音频切割等功能）。执行相关任务前程序会自动检测，未配置时会弹窗提醒。
                </p>

                <div className="grid md:grid-cols-2 gap-3.5 text-xs mb-4">
                  <div className="bg-white rounded-xl p-4 border border-blue-200 shadow-sm">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-bold text-slate-900">方式 1：应用内直接指定</span>
                      <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold">
                        推荐 · 即时生效
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      下载 Windows 版 FFmpeg 并解压后，打开<strong>「设置 → 外部工具 (Windows) → 外置 FFmpeg」</strong>，点击<strong>「选择 ffmpeg.exe」</strong>选中解压目录 <code className="font-mono bg-slate-100 px-1 rounded">bin\ffmpeg.exe</code>（同目录 <code className="font-mono">ffprobe.exe</code> 自动一并识别，无需重启）。
                    </p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-slate-200">
                    <div className="font-bold text-slate-900 mb-1.5">方式 2：系统环境变量 PATH</div>
                    <p className="text-slate-600 leading-relaxed">
                      将包含 <code className="font-mono bg-slate-100 px-1 rounded">ffmpeg.exe</code> 与 <code className="font-mono bg-slate-100 px-1 rounded">ffprobe.exe</code> 的 <code className="font-mono">bin</code> 目录添加到 Windows 系统环境变量 <strong>PATH</strong> 中，重启呆呆阅读即可自动识别。
                    </p>
                  </div>
                </div>

                <a
                  href="https://ffmpeg.org/download.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-colors shadow-sm"
                >
                  前往 FFmpeg 官方下载页面 <ExternalLink size={14} />
                </a>
              </div>

              {/* 7 Settings Overview */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {[
                  { t: '1. 存储 → 清空缓存', d: '查看占用大小，一键清理远程 PDF、音频、单词发音、缩略图与同步缓存。' },
                  { t: '2. 外部工具 (Windows)', d: '仅 Windows 端显示，应用内一键指定外置 ffmpeg.exe 路径。' },
                  { t: '3. 小智 AI 联动 → MCP', d: '快捷开关 MCP 连接，进入接入点配置与实时通讯日志页。' },
                  { t: '4. 听力设置 → 盲听遮字', d: '开关盲听遮字模式，配置点击胶囊为连锁显示整页或单点揭示。' },
                  { t: '5. 家长模式 → 测试模式', d: '开启后阅读和看视频不记录历史、不计入统计。' },
                  { t: '6. 在线词典发音', d: '切换英音 (UK) / 美音 (US)、即时试听对比并管理本地发音缓存。' },
                  { t: '7. 字典管理', d: '默认内置 stardict40000cn.db，可切换或删除自行导入的 .db 离线词典。' },
                ].map((s) => (
                  <div key={s.t} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="font-bold text-slate-900 mb-1">{s.t}</div>
                    <p className="text-slate-600 leading-relaxed">{s.d}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ==================== CHAPTER 10: FAQ ==================== */}
            <section id="faq" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                <SectionHeading
                  step="10"
                  title="常见问题 FAQ"
                  subtitle="涵盖 FFmpeg 配置、自动同步条件、SMB 视频、iOS/Android 权限、封面定制与打印排查。"
                  icon={<HelpCircle size={22} />}
                  accentClass="bg-pink-100 text-pink-700"
                />
                <div className="relative sm:w-60 shrink-0">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={faqQuery}
                    onChange={(e) => setFaqQuery(e.target.value)}
                    placeholder="搜索常见问题..."
                    className="w-full pl-9 pr-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-400"
                  />
                </div>
              </div>

              <div className="space-y-3">
                {filteredFaqs.map((item) => {
                  const isOpen = !!openFaqIds[item.id] || faqQuery.trim().length > 0;
                  return (
                    <div
                      key={item.id}
                      className={`rounded-2xl border transition-all ${
                        isOpen ? 'border-brand-200 bg-brand-50/20' : 'border-slate-200/80 bg-white hover:border-slate-300'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(item.id)}
                        className="w-full text-left px-5 py-4 flex items-center justify-between gap-4"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{item.q}</span>
                          <div className="flex gap-1.5">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-500 text-[10px] font-semibold"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <ChevronDown
                          size={18}
                          className={`text-slate-400 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-brand-600' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100/80">
                          <p className="pt-3">{item.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
                {filteredFaqs.length === 0 && (
                  <div className="text-center py-8 text-sm text-slate-400">
                    未找到相关问题，欢迎前往{' '}
                    <Link to="/about" className="text-brand-600 font-semibold underline">
                      小红书官方账号
                    </Link>{' '}
                    反馈交流。
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Guide;
