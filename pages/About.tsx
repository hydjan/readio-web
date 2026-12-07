import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, History, User, Heart, Sparkles, CheckCircle2, Globe, ArrowRight } from 'lucide-react';

const CHANGELOG: {
  version: string;
  date: string;
  highlight?: boolean;
  summary?: string;
  items: string[];
}[] = [
    {
      version: 'v0.3.4',
      date: '当前版本',
      highlight: true,
      summary: '全平台「绘本点读 + 视听精听 + AI 伴读 + 点读笔铺码」完整闭环正式成型！',
      items: [
        '🖨️ 重磅上线 OID3 智能点读笔铺码与制包：自动检测 6 项资源（场景 A~G）、四区可视化设计器、240ms 静音吸附波形切割、CMYK 零 K 去黑分色、图码合一/分离，支持同时导出毛毛虫 (.bnl) / 小蝌蚪 (.nob) / JoJo (.bnf) 点读包',
        '🤖 重磅接入小智 AI（MCP 协议扩展）：内置 16 项语音交互工具，融合 PDF 书签大纲与 OCR 章节识别，支持语音问内容、讲生词语法、查本地词典、读台词与语音翻页控制',
        '✨ .sync.json 升级 v2 三级同步精度：支持页级 / 句子级 / 单词级实时高亮跟随，支持同名 .srt / 词级 .json 一键自动对齐与 FFmpeg 静音边界微调',
        '🙈 新增「听力盲听遮字模式」与光爆揭开动效（支持连锁整页 / 单点核对），新增交互式 PDF 页面跳转链接（二维选框、50 步返回历史、页末断点等待）',
        '🎬 视频精听全面升级：支持 17 种格式、独创「回看显字幕」默认模式、FFprobe/FFmpeg 内嵌英文字幕自动提取、Ctrl/Cmd+S 截帧封面与 0.4x~2.0x 独立倍速',
        '🔍 点按查词升级：智能词形还原（复数/所有格/过去式/进行时）、英音 UK / 美音 US 本地缓存与离线原生 TTS 自动降级',
        '🛡️ 新增「家长测试模式」（自由调试绘本与铺码不污染统计历史）、Windows 应用内直接指定外置 ffmpeg.exe（即时生效）、地址栏智能清洗与结构化诊断弹窗',
      ],
    },
    {
      version: 'v0.1.3',
      date: '2026-05-25',
      items: ['🖥️ 新增视频字幕开关，支持灵活开启 / 关闭字幕显示'],
    },
    {
      version: 'v0.1.2',
      date: '2026-05-23',
      items: ['🔄 新增视频「自动播放下一集」功能，支持连续播放，学习更流畅'],
    },
    {
      version: 'v0.1.1',
      date: '2026-05-22',
      items: ['📊 新增视频播放进度自动记录与统计，学习时长一目了然'],
    },
    {
      version: 'v0.1.0',
      date: '2026-05-21',
      items: [
        '🎬 重磅上线「视频多媒体播放」功能',
        '⏱️ 支持按句跳转与精读精听模式',
        '🔤 支持字幕点击查词，实现音视频无缝取词学习',
      ],
    },
    {
      version: 'v0.0.9',
      date: '2026-03-02',
      items: [
        '📂 新增自定义离线词典导入功能',
        '📚 网盘配套提供大容量离线词典包',
      ],
    },
    {
      version: 'v0.0.8',
      date: '2026-01-31',
      items: ['🔍 新增集成字典查词功能，随读随查'],
    },
    {
      version: 'v0.0.7',
      date: '2026-01-28',
      items: ['新增清除缓存功能', '优化 WebDAV 和 SMB 书库连接'],
    },
    {
      version: 'v0.0.6',
      date: '2025-12-18',
      items: [
        '📖 显示阅读进度和累计阅读时间',
        '🕒 新增「最近阅读」功能，跨源快速继续上次阅读',
        '📊 新增阅读统计仪表盘，清楚看到每天、每周的阅读情况',
      ],
    },
    {
      version: 'v0.0.5',
      date: '2025-12-11',
      items: [
        '新增：OpenList / AList 网盘挂载支持',
        '优化：Android TV 遥控器焦点逻辑重构',
        '修复：波形编辑器在拖拽时可能出现的卡顿问题',
      ],
    },
    {
      version: 'v0.0.4',
      date: '2025-11-27',
      summary: '✨ 新增：音频分句与逐句播放',
      items: [
        '通过静音检测自动生成分句时间轴',
        '设计音频精听 UI（波形条 / 进度条 / 控制栏）',
        '全部控件支持遥控器焦点高亮与方向键操作',
      ],
    },
    {
      version: 'v0.0.3',
      date: '2025-11-20',
      items: ['✨ 新增：书籍音频同步功能，根据 .sync.json 实现 PDF 与音频自动翻页同步'],
    },
    {
      version: 'v0.0.2',
      date: '2025-11-18',
      items: ['✨ 新增：PDF 书籍缩略图显示'],
    },
    {
      version: 'v0.0.1',
      date: '2025-11-15',
      summary: '🚀 最小可运行版本（MVP）发布',
      items: [
        '多种书库来源（本地 / SMB / WebDAV / AList）',
        'PDF 阅读（单页 / 双页）、TV 遥控器优化',
        '目录导航与书库浏览',
      ],
    },
  ];

const About: React.FC = () => {
  return (
    <div className="w-full pb-20">
      {/* Header */}
      <div className="bg-gradient-to-b from-slate-900 via-[#0d182d] to-slate-900 text-white py-14 lg:py-16 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-200 text-xs font-semibold mb-4">
            <Sparkles size={13} />
            听一句，读一页，让阅读听得见
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            关于 呆呆阅读 Readio
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            一位开发者爸爸为家庭英语启蒙打造的全平台学习阅读器，记录每一次成长迭代，也欢迎与更多家长共同交流分享。
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10">
        {/* Author & Official Community (Moved up for instant visibility & QR access) */}
        <section className="bg-gradient-to-br from-white via-white to-amber-50/60 rounded-3xl p-6 sm:p-8 border border-amber-200/70 shadow-soft">
          <div className="flex items-center gap-3 mb-6 border-b border-amber-100 pb-4">
            <div className="bg-amber-100 p-2.5 rounded-2xl text-amber-700">
              <User size={22} />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                关于作者 & 官方交流社区
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                获取精选分级绘本资源、交流点读笔铺码技巧、反馈建议与申请体验验证码
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
            <div className="flex-1 text-slate-700 text-sm leading-relaxed space-y-3.5">
              <p>
                你好！我是呆呆阅读 Readio 的开发者 <strong className="text-slate-900">@静听海语</strong>。
              </p>
              <p>
                做这个 App 的初衷很简单：家里存了大量分级绘本 PDF、伴读音频和英文动画，但市面上一直缺少一款既能在客厅大屏电视上用遥控器护眼跟读，又能打通家庭 NAS / OpenList 网盘的纯粹学习工具。
              </p>
              <p>
                随着孩子成长和家长们的持续反馈，Readio 如今已从最初的同步翻页工具，进化为集<strong>绘本句词高亮点读、视频回看显字幕、小智 AI 语音外教、以及 OID3 智能点读笔铺码制包</strong>于一体的全平台阅读伙伴。
              </p>
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 leading-relaxed">
                <strong>小红书官方交流（扫码右侧二维码）：</strong>
                可获取精选分级绘本与同步音频资源、交流英语启蒙与点读笔铺码印刷技巧、反馈建议，以及提供本机 8 位设备码申请<strong>高级铺码导出体验验证码</strong>。
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  Made with <Heart size={14} className="text-rose-500 fill-rose-500" /> by a Developer Dad.
                </span>
                <a
                  href="https://readio.hydjan.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-brand-600 font-semibold hover:underline"
                >
                  <Globe size={13} />
                  readio.hydjan.com
                </a>
              </div>
            </div>

            <div className="flex-shrink-0 text-center bg-white p-4 rounded-2xl shadow-sm border border-slate-200/80">
              <div className="w-44 h-44 bg-slate-100 rounded-xl mb-3 overflow-hidden">
                <img
                  src="images/qr-code.jpg"
                  alt="小红书官方交流二维码"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs font-extrabold text-slate-800">扫码关注小红书</p>
              <p className="text-[11px] text-slate-500 mt-0.5">@静听海语</p>
            </div>
          </div>
        </section>

        {/* Update Log */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 shadow-soft border border-slate-200/80">
          <div className="flex items-center justify-between gap-3 mb-7 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="bg-brand-100 p-2.5 rounded-2xl text-brand-700">
                <History size={22} />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">更新日志</h2>
                <p className="text-xs text-slate-500 mt-0.5">持续打磨每一个亲子共读与英语启蒙细节</p>
              </div>
            </div>
            <Link
              to="/download"
              className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700"
            >
              下载 v0.3.4 <ArrowRight size={14} />
            </Link>
          </div>

          <div className="relative border-l-2 border-slate-200 ml-3 space-y-8">
            {CHANGELOG.map((log) => (
              <div key={log.version} className="ml-6 relative">
                <span
                  className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-4 border-white shadow-sm ${log.highlight ? 'bg-brand-600 ring-4 ring-brand-100' : 'bg-brand-400'
                    }`}
                />
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <h3 className="text-lg font-extrabold text-slate-900">{log.version}</h3>
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${log.highlight
                      ? 'bg-brand-100 text-brand-800 font-bold'
                      : 'bg-slate-100 text-slate-500'
                      }`}
                  >
                    {log.date}
                  </span>
                </div>
                {log.summary && (
                  <p className="text-sm font-semibold text-slate-700 mb-2">{log.summary}</p>
                )}
                <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {log.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-brand-500 font-bold mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Milestones & Future Roadmap */}
        <section className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200/80">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-200 pb-4">
            <div className="bg-indigo-100 p-2.5 rounded-2xl text-indigo-700">
              <Rocket size={22} />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">产品演进与未来规划</h2>
              <p className="text-xs text-slate-500 mt-0.5">一步步把家长最期待的构想变成现实</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-emerald-200/80 shadow-sm">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-slate-900 text-sm">⚡ 字幕 / 词级自动对齐</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  <CheckCircle2 size={11} /> 已在 v0.3.4 落地
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                配合同名 .srt 或词级 .json（WhisperX 等）一键自动生成句/词级 .sync.json，并叠加 FFmpeg 静音微调。
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-emerald-200/80 shadow-sm">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-slate-900 text-sm">🤖 AI 伴读 & 纸质点读笔闭环</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                  <CheckCircle2 size={11} /> 已在 v0.3.4 落地
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                打通小智 AI MCP 16 项语音伴读工具，并内置 OID3 专业铺码设计器与毛毛虫/小蝌蚪/JoJo 三笔点读包导出。
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-slate-900 text-sm">📖 更多电子书与学习生态</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                  持续探索
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                持续探索 EPUB 流式文档、更多 AI 语音互动场景与跨设备学习进度同步体验。
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-slate-900 text-sm">🌍 多语言界面与更细致的护眼交互</span>
                <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                  规划中
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                完善多语言 UI 支持，持续打磨大屏电视遥控器、平板触控与桌面创作效率。
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
