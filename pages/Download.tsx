import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Tv,
  Smartphone,
  Monitor,
  Cloud,
  Apple,
  AlertTriangle,
  Info,
  BookOpen,
  ChevronRight,
  ShieldAlert,
  Copy,
  Check,
  Sparkles,
  CheckCircle2,
  Cpu,
} from 'lucide-react';

const CURRENT_VERSION = '0.3.4';

const CloudDriveCard: React.FC<{
  name: string;
  badge: string;
  icon: React.ReactNode;
  desc: string;
  extractCode?: string;
  buttonText: string;
  gradientClass: string;
  link: string;
}> = ({ name, badge, icon, desc, extractCode, buttonText, gradientClass, link }) => {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    if (!extractCode) return;
    navigator.clipboard?.writeText(extractCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-soft border border-slate-200/80 hover:border-brand-300 transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-5">
          <div
            className={`w-14 h-14 ${gradientClass} text-white rounded-2xl flex items-center justify-center shadow-md`}
          >
            {icon}
          </div>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 text-slate-600">
            {badge}
          </span>
        </div>
        <h3 className="text-xl font-extrabold text-slate-900 mb-1.5">{name}</h3>
        <p className="text-sm text-slate-500 mb-4">{desc}</p>

        {extractCode && (
          <div className="mb-5 flex items-center justify-between px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs">
            <span className="text-slate-600">
              提取码：<strong className="font-mono text-slate-900 text-sm">{extractCode}</strong>
            </span>
            <button
              type="button"
              onClick={copyCode}
              className="inline-flex items-center gap-1 text-brand-600 hover:text-brand-700 font-bold"
            >
              {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
              {copied ? '已复制' : '复制'}
            </button>
          </div>
        )}
      </div>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center w-full py-3.5 rounded-xl font-bold text-white transition-all hover:opacity-95 shadow-sm ${gradientClass}`}
      >
        {buttonText}
      </a>
    </div>
  );
};

const Download: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('android');

  const tabs = [
    { id: 'android', name: '安卓 / 电视 TV', icon: <Smartphone size={18} /> },
    { id: 'windows', name: 'Windows 电脑', icon: <Monitor size={18} /> },
    { id: 'macos', name: 'macOS 电脑', icon: <Apple size={18} /> },
    { id: 'ios', name: 'iOS / iPadOS', icon: <Smartphone size={18} /> },
  ];

  return (
    <div className="w-full pb-20">
      {/* Top Header */}
      <div className="bg-gradient-to-b from-slate-900 via-[#0d182d] to-slate-900 text-white py-14 lg:py-16 border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-500/15 border border-brand-400/30 text-brand-200 text-xs font-mono font-semibold mb-4">
            <Sparkles size={13} />
            Latest Release · v{CURRENT_VERSION}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
            下载 呆呆阅读 Readio
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            支持 Android TV、手机平板、iOS / iPadOS、Windows 与 macOS 全平台。请选择方便的网盘镜像下载对应安装包。
          </p>

          {/* Platform Readiness Strip */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-200">
              <CheckCircle2 size={14} />
              Android / iOS / macOS 已内置 FFmpegKit，开箱即用
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-200">
              <Cpu size={14} />
              Windows 端支持应用内一键指定外置 ffmpeg.exe
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        {/* Cloud Drives Section */}
        <div className="bg-slate-50/95 backdrop-blur-sm rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-soft mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold text-slate-900 mb-2 flex items-center justify-center gap-2">
              <Cloud size={26} className="text-brand-600" />
              全平台官方网盘下载
            </h2>
            <p className="text-slate-600 text-sm">
              包含 Android / TV、Windows、macOS、iOS 全平台最新 v{CURRENT_VERSION} 安装包与配套扩展离线词典。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <CloudDriveCard
              name="百度网盘"
              badge="稳定镜像"
              icon={<span className="font-extrabold text-2xl">du</span>}
              gradientClass="bg-gradient-to-br from-blue-600 to-sky-500"
              desc="全平台安装包同步更新，提取码已自动附带"
              extractCode="8888"
              buttonText="前往百度网盘下载"
              link="https://pan.baidu.com/s/1dOkCeEtl1wRMEnAyacYOPA?pwd=8888"
            />
            <CloudDriveCard
              name="夸克网盘"
              badge="高速推荐"
              icon={<span className="font-extrabold text-2xl">Qk</span>}
              gradientClass="bg-gradient-to-br from-indigo-600 to-violet-500"
              desc="高速通道下载，支持直接在线转存全平台包"
              buttonText="前往夸克网盘下载"
              link="https://pan.quark.cn/s/26d2e080a02b"
            />
          </div>
        </div>

        {/* Installation Guide Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-soft">
          <div className="flex items-center gap-3.5 mb-7 pb-5 border-b border-slate-100">
            <div className="bg-brand-50 p-3 rounded-2xl text-brand-600">
              <BookOpen size={26} />
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">全平台保姆级安装教程</h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                请根据您的设备系统切换下方标签，查看安装包选择与首次权限配置说明
              </p>
            </div>
          </div>

          {/* Tab Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl font-bold text-xs sm:text-sm transition-all border ${
                    isActive
                      ? 'bg-brand-600 text-white border-brand-600 shadow-md shadow-brand-500/20 scale-[1.01]'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-brand-300 hover:text-brand-600 hover:bg-slate-50'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Contents */}
          <div className="bg-slate-50/70 border border-slate-200/70 rounded-2xl p-5 sm:p-8">
            {activeTab === 'android' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-200/70 pb-3.5">
                  <div className="bg-emerald-100 text-emerald-700 p-2 rounded-xl">
                    <Smartphone size={22} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    1. 安卓手机 / 平板 / 电视 TV（Android）
                  </h3>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                    对应安装包
                  </h4>
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 bg-white border border-emerald-200 rounded-xl font-mono text-xs text-slate-800">
                      <span>呆呆阅读Readio{CURRENT_VERSION}-arm64-v8a-android.apk</span>
                      <span className="bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full text-[11px] font-sans font-bold">
                        推荐 · 主流手机/平板
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 bg-white border border-slate-200 rounded-xl font-mono text-xs text-slate-700">
                      <span>呆呆阅读Readio{CURRENT_VERSION}-armeabi-v7a-android.apk</span>
                      <span className="bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold">
                        老旧设备 / 部分电视 TV
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 bg-white border border-slate-200 rounded-xl font-mono text-xs text-slate-700">
                      <span>呆呆阅读Readio{CURRENT_VERSION}-x86_64-android.apk</span>
                      <span className="bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold">
                        电脑安卓模拟器
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3">
                  <Info className="text-amber-600 shrink-0 mt-0.5" size={19} />
                  <div>
                    <h4 className="font-bold text-amber-900 text-sm">不知道选哪个？</h4>
                    <p className="text-amber-800 text-xs mt-1 leading-relaxed">
                      优先下载 <strong className="underline">arm64-v8a</strong> 版本（绝大多数新手机和平板均适用）。若老旧设备或电视盒子安装失败，请改用 <strong>armeabi-v7a</strong>；安卓模拟器选 <strong>x86_64</strong>。Android 端已内置 FFmpegKit，开箱即用。
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">安装与权限步骤</h4>
                  <ol className="relative border-l border-slate-200 ml-3 space-y-5">
                    <li className="relative pl-6">
                      <span className="absolute -left-3 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-xs font-bold ring-8 ring-slate-50">
                        1
                      </span>
                      <h5 className="font-bold text-slate-800 text-sm">下载并安装 APK</h5>
                      <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                        下载 <code className="bg-white px-1.5 py-0.5 border border-slate-200 rounded font-mono text-slate-700">arm64-v8a</code> 版本后直接点击安装；若系统提示“未知来源风险”，选择<strong>「允许安装 / 继续安装」</strong>即可。
                      </p>
                    </li>
                    <li className="relative pl-6">
                      <span className="absolute -left-3 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-xs font-bold ring-8 ring-slate-50">
                        2
                      </span>
                      <h5 className="font-bold text-slate-800 text-sm">Android 11+ 授予「所有文件访问权限」</h5>
                      <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                        使用本地书库（如 <code className="font-mono bg-white px-1 rounded">/storage/emulated/0/Readio</code>）时，首次扫描会自动跳转系统权限页，请找到「呆呆阅读 Readio」开启允许权限后返回即可正常扫描文件。
                      </p>
                    </li>
                  </ol>
                </div>

                <div className="bg-slate-100 border border-slate-200 rounded-2xl p-4 flex gap-3">
                  <Tv className="text-slate-600 shrink-0 mt-0.5" size={19} />
                  <p className="text-slate-600 text-xs leading-relaxed">
                    <strong>电视 TV 遥控器提示：</strong>呆呆阅读全面适配 Android TV 遥控器方向键、确认键、返回键与菜单键，推荐搭配 WebDAV / OpenList 书源，一家多台设备共享书库！
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'windows' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-200/70 pb-3.5">
                  <div className="bg-blue-100 text-blue-700 p-2 rounded-xl">
                    <Monitor size={22} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    2. 微软电脑（Windows）
                  </h3>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                    对应安装包
                  </h4>
                  <div className="p-3.5 bg-white border border-blue-200 rounded-xl font-mono text-xs text-slate-800 flex flex-wrap justify-between items-center gap-2">
                    <span>呆呆阅读Readio{CURRENT_VERSION}-windows.zip</span>
                    <span className="bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full text-[11px] font-sans font-bold">
                      绿色免安装版
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">安装步骤</h4>
                  <ol className="relative border-l border-slate-200 ml-3 space-y-5">
                    <li className="relative pl-6">
                      <span className="absolute -left-3 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-xs font-bold ring-8 ring-slate-50">
                        1
                      </span>
                      <h5 className="font-bold text-slate-800 text-sm">务必先完整解压（关键）</h5>
                      <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                        下载 <code className="bg-white px-1.5 py-0.5 border border-slate-200 rounded font-mono">.zip</code> 后<strong>不要</strong>在压缩软件预览界面直接运行，请右键选择<strong>「全部解压 / 解压到当前文件夹」</strong>。
                      </p>
                    </li>
                    <li className="relative pl-6">
                      <span className="absolute -left-3 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-xs font-bold ring-8 ring-slate-50">
                        2
                      </span>
                      <h5 className="font-bold text-slate-800 text-sm">双击运行主程序</h5>
                      <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                        进入解压后的目录，双击 <strong>呆呆阅读.exe</strong>（或 <strong>Readio.exe</strong>）即可启动使用。
                      </p>
                    </li>
                  </ol>
                </div>

                <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 flex gap-4">
                  <ShieldAlert className="text-rose-600 shrink-0 mt-0.5" size={22} />
                  <div>
                    <h4 className="font-bold text-rose-900 text-sm">
                      重要提示：Windows 端外置 FFmpeg 配置（现支持应用内一键指定）
                    </h4>
                    <p className="text-rose-800 text-xs mt-1.5 leading-relaxed">
                      Windows 端音频波形生成、音频静音分句、自动同步静音检测、视频内嵌字幕提取与铺码音频切割严格使用外置 FFmpeg。下载解压 Windows 版 FFmpeg 后，在软件内前往<strong>「设置 → 外部工具 (Windows) → 外置 FFmpeg」</strong>直接选中 <code className="font-mono bg-white/80 px-1 rounded">bin\ffmpeg.exe</code> 即可即时生效（无需重启），或配置到系统环境变量 PATH。
                    </p>
                    <div className="mt-3">
                      <Link
                        to="/guide?section=ffmpeg-windows"
                        className="inline-flex items-center gap-1 text-xs font-bold text-rose-800 bg-rose-100 hover:bg-rose-200 px-3.5 py-2 rounded-xl transition-colors border border-rose-300"
                      >
                        <span>查看 Windows 外置 FFmpeg 详细配置指南</span>
                        <ChevronRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'macos' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-200/70 pb-3.5">
                  <div className="bg-slate-200 text-slate-800 p-2 rounded-xl">
                    <Apple size={22} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    3. 苹果电脑（macOS）
                  </h3>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                    对应安装包
                  </h4>
                  <div className="p-3.5 bg-white border border-slate-200 rounded-xl font-mono text-xs text-slate-800 flex flex-wrap justify-between items-center gap-2">
                    <span>呆呆阅读Readio{CURRENT_VERSION}-mac.zip</span>
                    <span className="bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full text-[11px] font-sans font-bold">
                      已内置 FFmpegKit · 开箱即用
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">安装步骤</h4>
                  <ol className="relative border-l border-slate-200 ml-3 space-y-5">
                    <li className="relative pl-6">
                      <span className="absolute -left-3 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-xs font-bold ring-8 ring-slate-50">
                        1
                      </span>
                      <h5 className="font-bold text-slate-800 text-sm">双击解压</h5>
                      <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                        下载后直接<strong>双击</strong>压缩包，系统会自动解压出 <strong>呆呆阅读Readio.app</strong>。
                      </p>
                    </li>
                    <li className="relative pl-6">
                      <span className="absolute -left-3 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-xs font-bold ring-8 ring-slate-50">
                        2
                      </span>
                      <h5 className="font-bold text-slate-800 text-sm">打开“应用程序（Applications）”文件夹</h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mt-2.5">
                        <div className="bg-white p-3 rounded-xl border border-slate-200">
                          <span className="text-[10px] font-bold text-brand-600">方法一 · 快捷键</span>
                          <p className="text-slate-800 text-xs font-semibold mt-1">Shift + Command(⌘) + A</p>
                          <p className="text-slate-500 text-[11px] mt-0.5">点击桌面空白处后按下三键。</p>
                        </div>
                        <div className="bg-white p-3 rounded-xl border border-slate-200">
                          <span className="text-[10px] font-bold text-brand-600">方法二 · 顶部菜单</span>
                          <p className="text-slate-800 text-xs font-semibold mt-1">前往 → 应用程序</p>
                          <p className="text-slate-500 text-[11px] mt-0.5">点击屏幕最左上角菜单栏。</p>
                        </div>
                        <div className="bg-white p-3 rounded-xl border border-slate-200">
                          <span className="text-[10px] font-bold text-brand-600">方法三 · 访达边栏</span>
                          <p className="text-slate-800 text-xs font-semibold mt-1">点击 Finder 图标</p>
                          <p className="text-slate-500 text-[11px] mt-0.5">在左侧边栏点击“应用程序”。</p>
                        </div>
                      </div>
                    </li>
                    <li className="relative pl-6">
                      <span className="absolute -left-3 top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-xs font-bold ring-8 ring-slate-50">
                        3
                      </span>
                      <h5 className="font-bold text-slate-800 text-sm">拖拽至“应用程序”完成安装</h5>
                      <p className="text-slate-600 text-xs mt-1 leading-relaxed">
                        将 <strong>呆呆阅读Readio.app</strong> 拖入“应用程序”文件夹即可，以后在启动台直接打开。
                      </p>
                    </li>
                  </ol>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex gap-4">
                  <ShieldAlert className="text-amber-600 shrink-0 mt-0.5" size={22} />
                  <div>
                    <h4 className="font-bold text-amber-900 text-sm">
                      Mac 首次打开提示“无法验证开发者”的解锁方法（必看）
                    </h4>
                    <ol className="list-decimal ml-4 text-amber-800 text-xs mt-2 space-y-1 leading-relaxed">
                      <li>点击弹窗上的“取消”或“好”。</li>
                      <li>点击屏幕左上角 <strong> 苹果图标 → 系统设置 → 隐私与安全性</strong>。</li>
                      <li>右侧向下滑动找到已阻止使用「呆呆阅读」的提示，点击旁边的<strong>「仍要打开」</strong>。</li>
                      <li>输入开机密码或验证指纹即可永久解锁。</li>
                    </ol>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'ios' && (
              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-200/70 pb-3.5">
                  <div className="bg-indigo-100 text-indigo-700 p-2 rounded-xl">
                    <Smartphone size={22} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    4. 苹果手机 / iPad（iOS / iPadOS）
                  </h3>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                    对应安装包
                  </h4>
                  <div className="p-3.5 bg-white border border-indigo-200 rounded-xl font-mono text-xs text-slate-800 flex flex-wrap justify-between items-center gap-2">
                    <span>呆呆阅读Readio{CURRENT_VERSION}-ios.ipa</span>
                    <span className="bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full text-[11px] font-sans font-bold">
                      内置 FFmpegKit · iOS / iPadOS
                    </span>
                  </div>
                </div>

                <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 flex gap-3">
                  <Info className="text-sky-600 shrink-0 mt-0.5" size={19} />
                  <p className="text-sky-900 text-xs leading-relaxed">
                    <strong>本地书库路径提醒（v0.3.4）：</strong>受 iOS 沙盒机制限制，添加本地书源时<strong>仅支持填写相对路径</strong>（如 <code className="font-mono bg-white px-1 rounded">DaiDaiBooks/分级绘本</code>，自动映射应用 Documents 目录，请勿填 <code className="font-mono">/</code> 开头绝对路径）。您可通过系统「文件」App 将绘本放入呆呆阅读文件夹，或直接连接 WebDAV / OpenList！
                  </p>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3">
                  <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={19} />
                  <p className="text-amber-900 text-xs leading-relaxed">
                    请先打开<strong>「设置 → 通用 → 关于本机」</strong>确认您的 iOS 版本，按下方对应情况选择安装方式。
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200">
                    <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-3">
                      情况 A：iOS 17.0 以下（强烈推荐 TrollStore 巨魔商店，永久有效）
                    </span>
                    <ol className="list-decimal ml-4 text-slate-600 text-xs space-y-1.5 leading-relaxed">
                      <li>在设备上下载 <code className="bg-slate-100 px-1 py-0.5 rounded font-mono">呆呆阅读Readio{CURRENT_VERSION}-ios.ipa</code> 文件。</li>
                      <li>点击该文件选择“共享/发送到…”，在列表中选择 <strong>TrollStore（巨魔商店）</strong>。</li>
                      <li>点击 <strong>Install（安装）</strong>，几秒后桌面即出现图标，永久有效无需续签。</li>
                    </ol>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
                    <div>
                      <span className="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full">
                        情况 B：iOS 17.0 及以上（电脑辅助自签名，免费账号每 7 天刷新一次）
                      </span>
                    </div>

                    <div className="space-y-4 pt-2 border-t border-slate-100">
                      <div className="pl-3.5 border-l-2 border-brand-500">
                        <h5 className="font-bold text-slate-800 text-sm">方法 1：爱思助手（全中文，适合国内新手）</h5>
                        <ol className="list-decimal ml-4 text-slate-600 text-xs mt-1.5 space-y-1 leading-relaxed">
                          <li>电脑安装爱思助手并下载 <code className="font-mono">.ipa</code> 包，数据线连接手机并信任此电脑。</li>
                          <li>点击顶部<strong>「工具箱 → IPA 签名」</strong>，添加呆呆阅读 <code className="font-mono">.ipa</code> 文件。</li>
                          <li>选择<strong>「使用 Apple ID 签名」</strong>添加苹果账号后点击「开始签名」，成功后直接安装到手机。</li>
                        </ol>
                      </div>

                      <div className="pl-3.5 border-l-2 border-brand-500">
                        <h5 className="font-bold text-slate-800 text-sm">方法 2：AltStore（同 Wi-Fi 自动续签）</h5>
                        <ol className="list-decimal ml-4 text-slate-600 text-xs mt-1.5 space-y-1 leading-relaxed">
                          <li>电脑安装 AltServer 并在手机装好 <strong>AltStore</strong> 客户端。</li>
                          <li>手机下载 <code className="font-mono">呆呆阅读Readio{CURRENT_VERSION}-ios.ipa</code>，在 AltStore 左上角点「+」选择该 <code className="font-mono">.ipa</code> 文件登录 Apple ID 自动安装。</li>
                        </ol>
                      </div>

                      <div className="pl-3.5 border-l-2 border-brand-500">
                        <h5 className="font-bold text-slate-800 text-sm">方法 3：Sideloadly（稳定单次签名工具）</h5>
                        <ol className="list-decimal ml-4 text-slate-600 text-xs mt-1.5 space-y-1 leading-relaxed">
                          <li>电脑安装 Sideloadly（需安装官方版 iTunes），数据线连接手机和电脑。</li>
                          <li>将 <code className="font-mono">.ipa</code> 拖入 Sideloadly 左侧图标框，输入 Apple ID 后点击 <strong>Start</strong>，待底部显示 <strong>Done.</strong> 即完成。</li>
                        </ol>
                      </div>
                    </div>
                  </div>

                  <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 flex gap-4">
                    <ShieldAlert className="text-rose-600 shrink-0 mt-0.5" size={22} />
                    <div>
                      <h4 className="font-bold text-rose-900 text-sm">
                        自签名安装后的「最后一步」（非常重要）
                      </h4>
                      <ol className="list-decimal ml-4 text-rose-800 text-xs mt-2 space-y-1.5 leading-relaxed">
                        <li>打开手机<strong>「设置 → 通用 → VPN 与设备管理」</strong>，在“开发者 App”下点击您的 Apple ID。</li>
                        <li>点击<strong>「信任 xxx@xxx.com」</strong>并二次确认信任。</li>
                        <li>iOS 16 及以上如提示需开启开发者模式，请前往<strong>「设置 → 隐私与安全性」</strong>拉到底部开启「开发者模式」并重启手机。</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Download;
