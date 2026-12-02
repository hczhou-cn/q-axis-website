import React from 'react';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteConfig';
import { BrandLogoMark } from './Navbar';

interface FooterProps {
  onOpenDemo: () => void;
  onOpenTryQms: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDemo, onOpenTryQms }) => {
  return (
    <footer className="border-t border-slate-800/90 bg-[#04070F] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center gap-3">
              <BrandLogoMark className="h-9 w-9" />
              <div>
                <div className="text-base font-bold text-white">{BRAND_CONFIG.companyName}</div>
                <div className="font-mono text-[10px] tracking-[0.18em] text-slate-400">
                  {BRAND_CONFIG.companyNameEn}
                </div>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-400">
              专注中国先进制造业的新一代轻量化工业质量软件平台。坚持厂内私有化数据主权、不可绕过的合规红线与密级隔离工业 AI，陪伴每一家制造企业实现高质量增长。
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['ISO 9001', 'IATF 16949', 'ON-PREMISE', 'SHA-256'].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1 rounded border border-slate-800 bg-slate-900/80 px-2 py-0.5 font-mono text-[10px] text-slate-400"
                >
                  <ShieldCheck className="h-3 w-3 text-cyan-500" />
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Product Matrix Links */}
          <div className="lg:col-span-3">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
              产品矩阵
            </div>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#qms-dms" className="transition hover:text-cyan-300">
                  QMS-DMS 质量体系文件文控（旗舰）
                </a>
              </li>
              <li>
                <a href="#products" className="transition hover:text-cyan-300">
                  QMS-CAPA 不合格品与 8D 闭环
                </a>
              </li>
              <li>
                <a href="#products" className="transition hover:text-cyan-300">
                  QMS-SPC 制程统计与良率预警
                </a>
              </li>
              <li>
                <a href="#products" className="transition hover:text-cyan-300">
                  QMS-MSA 计量器具校验台账
                </a>
              </li>
              <li>
                <a href="#products" className="transition hover:text-cyan-300">
                  Q-AI 制造合规私有大模型中枢
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
              探索与体验
            </div>
            <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#industries" className="transition hover:text-cyan-300">
                  制造业解决方案
                </a>
              </li>
              <li>
                <a href="#architecture" className="transition hover:text-cyan-300">
                  私有化安全架构
                </a>
              </li>
              <li>
                <a href="#about" className="transition hover:text-cyan-300">
                  7 天快速上线流程
                </a>
              </li>
              <li>
                <button type="button" onClick={onOpenTryQms} className="transition hover:text-cyan-300">
                  进入 QMS-DMS 演示
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenDemo} className="transition hover:text-cyan-300">
                  预约专属顾问演示
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
              联系我们
            </div>
            <ul className="mt-4 space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                <span className="font-mono text-slate-200">{BRAND_CONFIG.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                <span className="font-mono">{BRAND_CONFIG.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                <span>{BRAND_CONFIG.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-[11px] text-slate-500 sm:flex-row">
          <div>
            © {new Date().getFullYear()} {BRAND_CONFIG.companyName} ({BRAND_CONFIG.companyNameEn}). 保留所有权利。
          </div>
          <div className="font-mono">
            ENGINEERED FOR PRECISION MANUFACTURING · BUILT FOR ZERO-DEFECT COMPLIANCE
          </div>
        </div>
      </div>
    </footer>
  );
};
