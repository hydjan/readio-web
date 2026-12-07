import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Monitor,
  Volume2,
  Layers,
  Wifi,
  Download,
  Sparkles,
  BookOpen,
  Bot,
  Printer,
  Headphones,
  Film,
  BarChart3,
  ShieldCheck,
  EyeOff,
  Search,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  Tv,
  Smartphone,
  Laptop,
  Tablet,
} from 'lucide-react';
import { RESOURCE_MODES } from '../components/guide/GuideData';

const HERO_SLIDES = [
  {
    src: 'images/screenshot-1.png',
    label: '多书源智能书库',
    caption: '本地 / WebDAV / OpenList / SMB 跨书源聚合，封面进度一目了然',
  },
  {
    src: 'images/screenshot-2.png',
    label: 'PDF 绘本同步点读',
    caption: '横屏智能双页拼屏、句词实时高亮、点按查词与盲听遮字',
  },
  {
    src: 'images/screenshot-3.png',
    label: '三栏波形同步编辑器',
    caption: '支持 .srt / 词级 .json 一键自动对齐，或直观拖拽波形精准微调',
  },
  {
    src: 'images/screenshot-4.png',
    label: '音频静音分句精听',
    caption: '无字幕自动 FFmpeg 静音分句与波形展示，支持逐句复读跟读',
  },
];

const HeroCarousel: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const prev = () => setActiveIndex((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const next = () => setActiveIndex((p) => (p + 1) % HERO_SLIDES.length);

  return (
    <div
      className="relative group"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Ambient glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-brand-500/25 via-sky-400/15 to-amber-400/20 rounded-3xl blur-2xl opacity-70 -z-10" />

      {/* Sleek Device Frame */}
      <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/80 shadow-2xl">
        {/* Top subtle bar */}
        <div className="px-4 py-2.5 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="text-[11px] font-medium text-slate-300 tracking-wide">
            {HERO_SLIDES[activeIndex].label}
          </span>
          <span className="text-[11px] font-mono text-slate-500">
            {activeIndex + 1} / {HERO_SLIDES.length}
          </span>
        </div>

        {/* Viewport */}
        <div className="relative w-full aspect-[4/3] bg-slate-950 overflow-hidden">
          {HERO_SLIDES.map((slide, index) => (
            <div
              key={slide.src}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                index === activeIndex
                  ? 'opacity-100 scale-100'
                  : 'opacity-0 scale-[1.02] pointer-events-none'
              }`}
            >
              <img
                src={slide.src}
                alt={slide.label}
                className="w-full h-full object-cover"
              />
            </div>
          ))}

          {/* Nav Arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label="上一张预览"
            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="下一张预览"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-slate-900/70 hover:bg-slate-900 text-white border border-white/15 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md"
          >
            <ChevronRight size={18} />
          </button>

          {/* Bottom Caption Overlay */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/65 to-transparent pt-10 pb-4 px-5">
            <p className="text-xs sm:text-sm text-slate-200 font-medium text-center mb-3">
              {HERO_SLIDES[activeIndex].caption}
            </p>
            <div className="flex justify-center gap-2">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`切换到 ${s.label}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? 'w-7 bg-brand-400'
                      : 'w-2 bg-white/30 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Home: React.FC = () => {
  const [readerTab, setReaderTab] = useState<'reader' | 'sync'>('reader');

  return (
    <div className="w-full overflow-x-clip">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative bg-[#081021] text-white pt-14 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
        {/* Background dot grid & soft radial glows */}
        <div className="absolute inset-0 bg-dot-grid-dark opacity-70" />
        <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] bg-brand-500/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[440px] h-[440px] bg-amber-500/15 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left / Copy Column */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs sm:text-sm font-medium text-brand-200 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <span>v0.3.4 焕新发布 · 绘本点读 × 视听精听 × AI伴读 × 点读笔铺码</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.12] mb-4">
                呆呆阅读{' '}
                <span className="bg-gradient-to-r from-brand-300 via-sky-300 to-amber-300 bg-clip-text text-transparent">
                  Readio
                </span>
              </h1>

              <p className="text-xl sm:text-2xl font-semibold text-amber-300/95 mb-5 tracking-wide">
                听一句，读一页，让阅读听得见。
              </p>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                专为儿童分级阅读与英语启蒙打造的全平台智能学习阅读器。支持{' '}
                <strong className="text-white font-semibold">PDF 句词级同步高亮</strong>、
                <strong className="text-white font-semibold">视频回看显字幕</strong>、
                <strong className="text-white font-semibold">点按查词与盲听遮字</strong>、
                <strong className="text-white font-semibold">小智 AI 语音联动</strong>与{' '}
                <strong className="text-white font-semibold">OID3 点读笔铺码制包</strong>。
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 justify-center lg:justify-start mb-9">
                <Link
                  to="/download"
                  className="px-7 py-3.5 bg-gradient-to-r from-brand-500 to-sky-500 hover:from-brand-400 hover:to-sky-400 text-white rounded-full font-bold text-base transition-all shadow-lg shadow-brand-500/30 flex items-center justify-center gap-2"
                >
                  <Download size={19} />
                  立即下载 v0.3.4
                </Link>
                <Link
                  to="/guide"
                  className="px-7 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/15 rounded-full font-semibold text-base transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
                >
                  <BookOpen size={19} />
                  阅读完整使用说明
                </Link>
              </div>

              {/* Supported Platforms Strip */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs text-slate-300">
                {[
                  { icon: <Tv size={14} />, label: 'Android TV' },
                  { icon: <Smartphone size={14} />, label: 'Android 手机/平板' },
                  { icon: <Tablet size={14} />, label: 'iOS / iPadOS' },
                  { icon: <Monitor size={14} />, label: 'Windows' },
                  { icon: <Laptop size={14} />, label: 'macOS' },
                ].map((p) => (
                  <span
                    key={p.label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-slate-200"
                  >
                    <span className="text-brand-400">{p.icon}</span>
                    {p.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Right / Real App Carousel Column */}
            <div className="lg:col-span-6">
              <HeroCarousel />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FAMILY READING STORY BANNER ==================== */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-soft border border-slate-200/80 bg-brand-50">
                <img
                  src="images/hero-family-reading.jpg"
                  alt="家庭客厅大屏亲子绘本共读场景"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold">
                <Sparkles size={14} />
                为什么万千英语启蒙家庭选择 Readio？
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                从客厅大屏共读到纸质点读笔，
                <span className="text-brand-600">一站式打通英语启蒙闭环</span>
              </h2>
              <p className="text-slate-600 leading-relaxed">
                界面统一且深度适配电视遥控器、键盘、鼠标与触控操作。无需封闭高价会员，将您收藏的牛津树、RAZ、海尼曼绘本、原版英文动画与有声书统一接入家庭书库，随时随地开启沉浸式听读体验。
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    icon: <Monitor size={18} />,
                    bg: 'bg-sky-50 text-sky-600',
                    title: '全平台大屏小屏统一',
                    desc: '电视护眼远距遥控、平板随身点读、电脑高效制码。',
                  },
                  {
                    icon: <Wifi size={18} />,
                    bg: 'bg-emerald-50 text-emerald-600',
                    title: '多书源家庭共享',
                    desc: '本地 / WebDAV (OpenList、AList) / SMB NAS 跨源聚合。',
                  },
                  {
                    icon: <BarChart3 size={18} />,
                    bg: 'bg-indigo-50 text-indigo-600',
                    title: '阅读统计 + 家长测试模式',
                    desc: '防误触统计时长与趋势；测试模式自由调试不污染记录。',
                  },
                  {
                    icon: <Printer size={18} />,
                    bg: 'bg-amber-50 text-amber-600',
                    title: '电子到纸质点读闭环',
                    desc: '一键生成 CMYK 零 K 铺码 PDF 与三款主流点读笔点读包。',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-2xl bg-slate-50/90 border border-slate-200/70 hover:border-brand-200 transition-colors"
                  >
                    <div className={`w-9 h-9 rounded-xl ${item.bg} flex items-center justify-center mb-3`}>
                      {item.icon}
                    </div>
                    <h3 className="font-bold text-slate-900 text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4 FLAGSHIP SPOTLIGHTS ==================== */}
      <section className="py-20 lg:py-24 bg-[#f8fafc] bg-dot-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {/* Spotlight 1: PDF Sync + Dictionary + Blind Listening */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-800 text-xs font-bold">
                <BookOpen size={14} />
                核心引擎 01 · PDF 绘本同步点读
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                页级 / 句子级 / 单词级同步高亮，
                <span className="text-brand-600">像高级点读机一样指读</span>
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                支持横屏智能双页拼屏（封面、宽幅跨页插画与互动页自动居中单页），升级{' '}
                <code className="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono text-xs text-brand-700">
                  .sync.json v2
                </code>{' '}
                三级同步精度。有同名 <code className="font-mono text-xs">.srt</code> / 词级{' '}
                <code className="font-mono text-xs">.json</code> 时一键自动对齐并静音微调，也能在 4:2:1 三栏波形编辑器中手动精修。
              </p>

              <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
                <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
                  <div className="flex items-center gap-2 font-bold text-slate-800 text-sm mb-1.5">
                    <Search size={16} className="text-brand-600" />
                    点按查词与英美发音
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    内置 4 万词星际译王词典与智能词形还原（复数/过去式/进行时），支持导入扩展 .db；英音 UK / 美音 US 本地缓存 + 离线原生 TTS 降级。
                  </p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
                  <div className="flex items-center gap-2 font-bold text-slate-800 text-sm mb-1.5">
                    <EyeOff size={16} className="text-amber-600" />
                    听力盲听遮字 & 互动跳转
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    进入绘本自动遮挡英文，点击胶囊伴随光爆动画揭示文字（连锁整页 / 单点核对）；支持互动绘本跳转链接与 50 步返回历史。
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/guide?section=reader"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700 group"
                >
                  了解音画同步与编辑器详解
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-white rounded-3xl p-3 sm:p-4 border border-slate-200/90 shadow-soft">
                <div className="flex items-center justify-between gap-2 mb-3 px-1">
                  <div className="inline-flex bg-slate-100 p-1 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setReaderTab('reader')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        readerTab === 'reader'
                          ? 'bg-white text-brand-700 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      绘本同步点读视图
                    </button>
                    <button
                      type="button"
                      onClick={() => setReaderTab('sync')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                        readerTab === 'sync'
                          ? 'bg-white text-brand-700 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      三栏波形同步编辑器
                    </button>
                  </div>
                  <span className="hidden sm:inline-block text-[11px] font-mono text-slate-400">
                    {readerTab === 'reader' ? 'ReaderPage' : 'SyncManagerPage'}
                  </span>
                </div>
                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 aspect-[4/3]">
                  <img
                    src={readerTab === 'reader' ? 'images/screenshot-2.png' : 'images/screenshot-3.png'}
                    alt={readerTab === 'reader' ? '绘本点读界面' : '音频波形同步编辑器界面'}
                    className="w-full h-full object-cover transition-all duration-300"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Spotlight 2: Video & Audio Intensive Listening (Banana Illustration) */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden border border-slate-200/90 shadow-soft bg-white p-3">
                <img
                  src="images/feature-listening-video.jpg"
                  alt="视频回看显字幕与音频静音分句精听示意"
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold">
                <Film size={14} />
                核心引擎 02 · 视频 & 音频精听模式
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                独创视频<span className="text-rose-600">「回看显字幕」</span>，
                无痛练就纯正英语听力
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                看动画片总盯着字幕看？开启默认「回看显字幕」模式：正常播放隐藏字幕专注盲听；遇到没听清的句子，按左键或双击左侧回退一句，台词自动浮现并在播完该句后自动淡出。
              </p>

              <ul className="space-y-3 text-sm text-slate-700">
                {[
                  '支持 17 种主流视频格式，自动识别外挂字幕（.en.srt 优先）及 FFmpeg 提取内嵌英文字幕',
                  '点击字幕任意英文单词自动暂停视频并弹出查词发音卡片，关闭后无缝续播',
                  '支持 0.4x ~ 2.0x 独立倍速、长按 ±15 秒快进退、自动下一集与 Ctrl/Cmd+S 截帧封面',
                  '纯音频支持 .srt 滚动字幕点句即播；无字幕自动静音分句（-35dB / 0.3s）+ 逐句复读',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <CheckCircle2 size={18} className="text-rose-500 shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  to="/guide?section=media"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-rose-600 hover:text-rose-700 group"
                >
                  查看视听精听与快捷操作说明
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

          {/* Spotlight 3: XiaoZhi AI MCP (Banana Illustration) */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold">
                <Bot size={14} />
                核心引擎 03 · 小智 AI 联动（MCP 协议）
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                一键接入小智 AI，内置{' '}
                <span className="text-indigo-600">16 项 MCP 语音工具</span>
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                粘贴 <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-slate-200">xiaozhi.me</code>{' '}
                专属 WebSocket 接入点，立刻让小智成为陪伴孩子阅读的 AI 外教与书童。深度融合 PDF 原生书签大纲与 OCR 章节智能识别，跨页上下文随时掌握。
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  '“小智，这一页内容是什么？”',
                  '“讲解这一页的生词难词”',
                  '“讲讲这一页的语法句型”',
                  '“查一下单词 dinosaur”',
                  '“刚才那句台词是什么？”',
                  '“翻到下一页 / 跳到第 10 页”',
                ].map((quote) => (
                  <span
                    key={quote}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-white border border-indigo-200/80 text-indigo-800 text-xs font-medium shadow-sm"
                  >
                    {quote}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/guide?section=xiaozhi"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-indigo-600 hover:text-indigo-700 group"
                >
                  查看配置步骤与全部 16 项 MCP 工具清单
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-slate-200/90 shadow-soft bg-white p-3">
                <img
                  src="images/feature-xiaozhi-ai.jpg"
                  alt="小智 AI MCP 语音联动伴读示意"
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>

          {/* Spotlight 4: OID3 Smart Reading Pen Coding (Banana Illustration) */}
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-3xl overflow-hidden border border-slate-200/90 shadow-soft bg-white p-3">
                <img
                  src="images/feature-oid-pen.jpg"
                  alt="OID3 智能点读笔铺码与 CMYK 零 K 去黑分色示意"
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                <Printer size={14} />
                核心引擎 04 · OID3 智能点读笔铺码与制包
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                电子绘本一键变身<span className="text-emerald-600">实体点读纸质书</span>
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                内置四区可视化铺码设计器与 240ms 静音吸附波形切割条，自动检测 6 项配套资源智能匹配最佳铺码方案（场景 A~G）。支持直接复用已切割音频免 FFmpeg 铺码，并一键导出三款主流点读笔点读包！
              </p>

              <div className="grid grid-cols-3 gap-3 pt-1">
                {[
                  { pen: '毛毛虫点读笔', ext: '.bnl', color: 'border-emerald-200 bg-emerald-50/70 text-emerald-800' },
                  { pen: '小蝌蚪点读笔', ext: '.nob', color: 'border-sky-200 bg-sky-50/70 text-sky-800' },
                  { pen: 'JoJo 点读笔', ext: '.bnf', color: 'border-amber-200 bg-amber-50/70 text-amber-800' },
                ].map((item) => (
                  <div key={item.ext} className={`rounded-2xl p-3 border text-center ${item.color}`}>
                    <div className="font-mono font-extrabold text-base">{item.ext}</div>
                    <div className="text-xs font-semibold mt-0.5">{item.pen}</div>
                  </div>
                ))}
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>CMYK 零 K 去黑分色</strong>：原书图文黑转 CMY 复合黑，仅码点使用 100% 纯 K 碳黑，识别率拉满
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    支持 <strong>图码合一 / 图码分离</strong>、600/1200 DPI、背景码点填充及跨页拖拽编辑
                  </span>
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  to="/guide?section=oid"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-700 group"
                >
                  打开 OID3 铺码选型向导与印刷指南
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SIX CORE RESOURCE MODES ==================== */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200 text-xs font-bold mb-3">
              <Layers size={14} />
              智能资源聚合识别
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-3">
              六大核心学习模式，同目录自动组合
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              只需将同一本书或视频的配套文件放于同目录并保持主文件名一致，书库扫描器即自动合并呈现对应学习模式。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESOURCE_MODES.map((m) => (
              <div
                key={m.mode}
                className={`relative rounded-2xl p-6 border transition-all duration-300 flex flex-col ${
                  m.highlight
                    ? 'border-brand-400 bg-gradient-to-b from-brand-50/70 to-white shadow-lg shadow-brand-500/10 ring-1 ring-brand-200'
                    : 'border-slate-200/80 bg-white hover:border-brand-300 hover:shadow-soft'
                }`}
              >
                {m.badge && (
                  <span
                    className={`absolute top-4 right-4 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      m.highlight
                        ? 'bg-brand-600 text-white'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {m.badge}
                  </span>
                )}
                <div className="text-xs font-mono font-semibold text-brand-600 bg-brand-50/90 border border-brand-100 px-2.5 py-1 rounded-lg w-fit mb-3">
                  {m.combo}
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-2">{m.mode}</h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">{m.summary}</p>
                <ul className="space-y-2 mt-auto pt-3 border-t border-slate-100">
                  {m.details.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-slate-700">
                      <span className="text-brand-500 font-bold mt-0.5">•</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== MULTI-SOURCE & STATS DUAL SHOWCASE ==================== */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Multi-source Library Card */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center mb-5">
                  <Wifi size={24} />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
                  多书源融合 & 跨源「最近阅读」
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  统一管理本地目录、WebDAV（OpenList / AList / 坚果云 / Nextcloud）与 SMB / NAS 家庭共享。输入地址自动清洗纠偏，远程连接失败弹出结构化诊断报告与排查建议。
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  {[
                    '最近阅读：跨源聚合最近 30 条续读记录',
                    '竖屏 3 列 / 横屏大屏 5 列自适应网格',
                    '封面直显已读遍数、累计时长与进度条',
                    '重启自动恢复上次书源、目录与焦点卡片',
                  ].map((item) => (
                    <div key={item} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-700 font-medium">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-100">
                <Link
                  to="/guide?section=sources"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 hover:text-brand-700"
                >
                  查看多书源填写示例与 OpenList 接入指南 <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* Stats & Parent Test Mode Card */}
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mb-5">
                  <BarChart3 size={24} />
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-3">
                  阅读统计仪表盘 & 家长测试模式
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  本地 SQLite 精准沉淀每一次阅读与观看，单次 ≥15 秒才计入有效次数防误触，视频达 ≥95% 计为看完 1 遍。开启「家长测试模式」，调试绘本与铺码不污染孩子数据！
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  {[
                    '今日 / 本周 / 本月 / 今年 KPI 与连续天数',
                    '近 7 天 / 7 周 / 7 月 / 7 年双柱趋势图',
                    '累计时长 Top 10 与读完次数 Top 10 榜单',
                    '家长测试模式顶部醒目提示，不入历史统计',
                  ].map((item) => (
                    <div key={item} className="p-3 rounded-xl bg-amber-50/50 border border-amber-100 text-slate-700 font-medium">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to="/guide?section=stats"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 hover:text-amber-800"
                >
                  查看阅读统计与家长模式详解 <ArrowRight size={15} />
                </Link>
                <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                  <ShieldCheck size={14} className="text-emerald-500" />
                  纯本地 SQLite 存储
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BOTTOM CTA ==================== */}
      <section className="relative py-20 bg-gradient-to-br from-brand-700 via-brand-600 to-sky-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-dot-grid-dark opacity-40" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-semibold mb-5">
            <Volume2 size={14} />
            呆呆阅读 Readio v0.3.4
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight">
            准备好开启「听得见」的家庭阅读时光了吗？
          </h2>
          <p className="text-brand-100 text-base sm:text-lg mb-9 max-w-2xl mx-auto">
            覆盖 Android TV、手机平板、iOS、Windows 与 macOS，让孩子在欢声与书香中爱上英语阅读。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/download"
              className="inline-flex items-center justify-center gap-2 bg-white text-brand-700 px-8 py-4 rounded-full font-bold text-base hover:bg-brand-50 transition-all shadow-xl"
            >
              <Download size={19} />
              立即下载最新版
            </Link>
            <Link
              to="/guide"
              className="inline-flex items-center justify-center gap-2 bg-brand-800/40 hover:bg-brand-800/60 text-white border border-white/25 px-8 py-4 rounded-full font-bold text-base transition-all"
            >
              <Headphones size={19} />
              浏览完整使用说明
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
