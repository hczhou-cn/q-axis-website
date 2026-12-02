import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Terminal, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteConfig';

interface NavbarProps {
  onOpenDemo: () => void;
  onOpenTryQms: () => void;
}

const NAV_ITEMS = [
  { label: '产品矩阵', href: '#products' },
  { label: '旗舰 QMS-DMS', href: '#qms-dms' },
  { label: '行业方案', href: '#industries' },
  { label: '安全与架构', href: '#architecture' },
  { label: '关于我们', href: '#about' },
];

export const BrandLogoMark: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="qaxis-grad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#22D3EE" />
        <stop offset="55%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#0EA5E9" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="36" height="36" rx="9" fill="#0B1222" stroke="url(#qaxis-grad)" strokeWidth="1.5" />
    <path
      d="M20 8L30.5 14V26L20 32L9.5 26V14L20 8Z"
      stroke="url(#qaxis-grad)"
      strokeWidth="1.8"
      fill="rgba(34, 211, 238, 0.08)"
    />
    <circle cx="20" cy="20" r="4.2" fill="#22D3EE" />
    <path d="M23 23L29 29" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M20 8V13.5M30.5 14L25.5 17M9.5 14L14.5 17" stroke="rgba(165, 243, 252, 0.55)" strokeWidth="1.2" />
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemo, onOpenTryQms }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-[#050811]/85 py-3 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#top" className="group flex items-center gap-3">
          <BrandLogoMark className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="text-base font-bold tracking-tight text-white">
              {BRAND_CONFIG.companyName}
              <span className="ml-2 hidden rounded border border-cyan-500/30 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-cyan-300 sm:inline-block">
                Q-AXIS
              </span>
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
              {BRAND_CONFIG.companyNameEn}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-800/80 bg-slate-900/55 px-2 py-1 backdrop-blur-md lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/80 hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={onOpenTryQms}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <Terminal className="h-3.5 w-3.5 text-cyan-400" />
            <span>体验 QMS-DMS</span>
          </button>
          <button
            type="button"
            onClick={onOpenDemo}
            className="group inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(6,182,212,0.35)] transition hover:brightness-110"
          >
            <span>预约专属演示</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 p-2 text-slate-200 lg:hidden"
          aria-label="切换导航菜单"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#070B14]/95 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col space-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800/70 hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenTryQms();
                }}
                className="rounded-lg border border-slate-700 bg-slate-900 py-2.5 text-xs font-medium text-slate-200"
              >
                体验 QMS-DMS
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDemo();
                }}
                className="rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 py-2.5 text-xs font-semibold text-white"
              >
                预约专属演示
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
