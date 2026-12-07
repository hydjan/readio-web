import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Menu, X, Download, HelpCircle, Home, Info, Sparkles } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { name: '首页', path: '/', icon: <Home size={16} /> },
    { name: '使用说明', path: '/guide', icon: <HelpCircle size={16} /> },
    { name: '点读笔铺码', path: '/guide?section=oid', icon: <Sparkles size={16} />, matchQuery: 'oid' },
    { name: '关于', path: '/about', icon: <Info size={16} /> },
  ];

  const isActive = (link: { path: string; matchQuery?: string }) => {
    if (link.matchQuery) {
      return location.pathname === '/guide' && location.search.includes(`section=${link.matchQuery}`);
    }
    if (link.path === '/guide') {
      return location.pathname === '/guide' && !location.search.includes('section=oid');
    }
    return location.pathname === link.path;
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-200/80'
          : 'bg-white/80 backdrop-blur-md border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2.5 group">
              <div className="bg-gradient-to-br from-brand-500 to-brand-600 text-white p-2 rounded-xl shadow-sm shadow-brand-500/25 group-hover:scale-105 transition-transform">
                <BookOpen size={20} />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-extrabold text-lg text-slate-900 tracking-tight">
                  呆呆阅读 <span className="text-brand-600">Readio</span>
                </span>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-brand-50 text-brand-700 border border-brand-200/70">
                  v0.3.4
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition-all ${
                  isActive(link)
                    ? 'text-brand-700 bg-brand-50 ring-1 ring-brand-200/70'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
            <div className="pl-2">
              <Link
                to="/download"
                className={`flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow-md ${
                  location.pathname === '/download'
                    ? 'bg-brand-700 text-white shadow-brand-500/25'
                    : 'bg-gradient-to-r from-brand-600 to-sky-500 text-white hover:from-brand-700 hover:to-brand-600 shadow-brand-500/20'
                }`}
              >
                <Download size={16} />
                立即下载
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-brand-600 hover:bg-slate-100 focus:outline-none transition-colors"
              aria-label="切换导航菜单"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-lg">
          <div className="px-3 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  isActive(link)
                    ? 'text-brand-700 bg-brand-50'
                    : 'text-slate-600 hover:text-brand-600 hover:bg-slate-50'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
            <Link
              to="/download"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 mt-2 px-4 py-3 rounded-xl text-base font-semibold bg-gradient-to-r from-brand-600 to-sky-500 text-white shadow-sm"
            >
              <Download size={18} />
              立即下载 v0.3.4
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
