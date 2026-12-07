import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Heart, Globe, Sparkles } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="bg-gradient-to-br from-brand-500 to-sky-400 text-white p-2 rounded-xl">
                <BookOpen size={20} />
              </div>
              <span className="text-white text-xl font-extrabold tracking-tight">
                呆呆阅读 <span className="text-brand-400">Readio</span>
              </span>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-slate-800 text-brand-300 border border-slate-700">
                v0.3.4
              </span>
            </div>
            <p className="text-amber-300/90 text-sm font-medium mb-3">
              「听一句，读一页，让阅读听得见。」
            </p>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              专为儿童分级阅读与英语启蒙打造的全平台「绘本点读 + 视听精听 + AI 伴读 + 点读笔铺码」智能学习阅读器。全面覆盖
              Android TV、手机平板、iOS / iPadOS、Windows 与 macOS。
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-4">
                快速导航
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    首页概览
                  </Link>
                </li>
                <li>
                  <Link to="/guide" className="hover:text-white transition-colors">
                    完整使用说明
                  </Link>
                </li>
                <li>
                  <Link to="/download" className="hover:text-white transition-colors">
                    全平台下载
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    更新日志与关于
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-4">
                热门专题
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <Link to="/guide?section=oid" className="hover:text-white transition-colors">
                    OID3 点读笔铺码
                  </Link>
                </li>
                <li>
                  <Link to="/guide?section=xiaozhi" className="hover:text-white transition-colors">
                    小智 AI MCP 联动
                  </Link>
                </li>
                <li>
                  <Link to="/guide?section=sources" className="hover:text-white transition-colors">
                    WebDAV / OpenList 书源
                  </Link>
                </li>
                <li>
                  <Link to="/guide?section=ffmpeg-windows" className="hover:text-white transition-colors">
                    Windows FFmpeg 配置
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Community */}
          <div className="md:col-span-3">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-4">
              官方交流
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              <a
                href="https://readio.hydjan.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Globe size={16} className="text-brand-400" />
                readio.hydjan.com
              </a>
              <Link
                to="/about"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Sparkles size={16} className="text-rose-400" />
                小红书：@静听海语（扫码交流）
              </Link>
              <p className="text-xs text-slate-500 pt-2 leading-relaxed">
                获取精选分级绘本资源、交流点读笔铺码技巧或申请高级铺码体验验证码，欢迎前往关于页扫码关注。
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800/80 mt-10 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} 呆呆阅读 Readio. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart size={13} className="text-rose-500 fill-rose-500" /> for kids & family reading.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
