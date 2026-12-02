import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Terminal,
  X,
} from 'lucide-react';
import { BRAND_CONFIG, ProductItem } from '../data/siteConfig';

function useEscapeClose(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);
}

interface DemoBookingModalProps {
  open: boolean;
  onClose: () => void;
}

export const DemoBookingModal: React.FC<DemoBookingModalProps> = ({ open, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    company: '',
    contactName: '',
    phone: '',
    industry: '汽车零部件制造 (IATF 16949)',
    scale: '100–300 人制造企业',
    focus: 'QMS-DMS 质量体系文件文控系统',
    note: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  useEscapeClose(open, resetAndClose);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={resetAndClose}
    >
      <div
        className="glass-panel relative w-full max-w-lg overflow-hidden rounded-2xl border-cyan-500/30 p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={resetAndClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          aria-label="关闭弹窗"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-xl font-bold text-white">演示预约已登记</h3>
            <p className="mt-2 text-sm text-slate-300">
              感谢 <strong className="text-cyan-300">{form.company || '贵司'}</strong> 的关注！我们的制造业质量数字化顾问将在 2 个工作小时内通过{' '}
              <span className="font-mono text-slate-100">{form.phone}</span> 与 {form.contactName || '您'} 联系，为您安排「{form.focus}」专属实机演示。
            </p>
            <div className="mt-5 rounded-xl border border-slate-800 bg-slate-950/75 p-4 text-left font-mono text-xs text-slate-400">
              <div>行业：{form.industry}</div>
              <div className="mt-1">规模：{form.scale}</div>
              <div className="mt-1">咨询专线：{BRAND_CONFIG.phone} · {BRAND_CONFIG.email}</div>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-semibold text-white"
            >
              返回官网首页
            </button>
          </div>
        ) : (
          <>
            <div className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan-400">
              BOOK A FACTORY DEMO
            </div>
            <h3 className="mt-1.5 text-xl font-bold text-white">预约制造业专属实机演示</h3>
            <p className="mt-1 text-xs text-slate-400">
              由工业软件工程师 + 质量体系顾问联合演示，免费提供私有化架构与 7 天上线评估报告。
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">企业名称 *</label>
                  <input
                    required
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="如：苏州精密机电有限公司"
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">联系人姓名 *</label>
                  <input
                    required
                    type="text"
                    value={form.contactName}
                    onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                    placeholder="如：王经理 / 体系负责人"
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">手机号 / 微信号 *</label>
                  <input
                    required
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="用于发送演示会议链接"
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">所属制造行业</label>
                  <select
                    value={form.industry}
                    onChange={(e) => setForm({ ...form, industry: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option>汽车零部件制造 (IATF 16949)</option>
                    <option>精密机加工 / 装备制造 (ISO 9001)</option>
                    <option>电子装配 / 新能源电池</option>
                    <option>医疗器械 / 高端新材料 (ISO 13485)</option>
                    <option>其他离散制造企业</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-300">企业规模</label>
                  <select
                    value={form.scale}
                    onChange={(e) => setForm({ ...form, scale: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option>100 人以下精益工厂</option>
                    <option>100–300 人制造企业</option>
                    <option>300–1000 人中大型制造集团</option>
                    <option>1000 人以上多工厂集团</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300">核心关注产品</label>
                  <select
                    value={form.focus}
                    onChange={(e) => setForm({ ...form, focus: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option>QMS-DMS 质量体系文件文控系统</option>
                    <option>QMS-DMS + QMS-CAPA 8D 质量闭环</option>
                    <option>全套工业质量平台定制评估</option>
                    <option>密级隔离本地工业 AI 方案</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300">补充需求（选填）</label>
                <textarea
                  rows={2}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="例如：近期准备 IATF 16949 审核、需要对接企业微信/钉钉审批..."
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950/90 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(6,182,212,0.35)] transition hover:brightness-110"
              >
                提交预约，获取专属演示方案
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

interface TryQmsModalProps {
  open: boolean;
  onClose: () => void;
  onBookDemo: () => void;
}

export const TryQmsModal: React.FC<TryQmsModalProps> = ({ open, onClose, onBookDemo }) => {
  const [copied, setCopied] = useState(false);
  useEscapeClose(open, onClose);

  if (!open) return null;

  const dockerCmd = 'cd qms-dms && docker compose up -d --build';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(dockerCmd);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-cyan-500/30 p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          aria-label="关闭弹窗"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-cyan-400">
          <Terminal className="h-4 w-4" />
          <span>QMS-DMS PRIVATE SANDBOX &amp; DEMO</span>
        </div>
        <h3 className="mt-1.5 text-xl font-bold text-white">体验旗舰产品 QMS-DMS 质量体系文控系统</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
          QMS-DMS 采用 100% 厂内私有化交付架构，支持 Docker Compose 一键部署体验（内置 6 类完整工厂角色与演示数据），您也可直接预约我们的顾问为您开启专属云端沙箱演示。
        </p>

        {/* Primary CTA for external visitors */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-500/35 bg-gradient-to-r from-cyan-500/15 to-blue-600/15 p-4">
          <div>
            <div className="text-sm font-semibold text-white">需要在线专属沙箱演示账号？</div>
            <div className="mt-0.5 text-xs text-slate-300">由工程顾问 1 对 1 演示工位扫码防错、外审 ZIP 取证与 AI 差异分析</div>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookDemo();
            }}
            className="shrink-0 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] transition hover:brightness-110"
          >
            预约专属演示 →
          </button>
        </div>

        {/* Private Deployment Local Entry Links */}
        <div className="mt-4">
          <div className="text-[11px] font-medium text-slate-400">已在本地或内网部署 QMS-DMS？快捷入口：</div>
          <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
            <a
              href={BRAND_CONFIG.qmsDmsUrls.devFrontend}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col justify-between rounded-xl border border-slate-700/80 bg-slate-900/80 p-3 transition hover:border-cyan-400/50 hover:bg-cyan-500/10"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-cyan-200">
                <span>本地体验前端</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </div>
              <div className="mt-1.5 font-mono text-[11px] text-slate-400">localhost:5173</div>
            </a>

            <a
              href={BRAND_CONFIG.qmsDmsUrls.dockerFrontend}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col justify-between rounded-xl border border-slate-700/80 bg-slate-900/80 p-3 transition hover:border-cyan-400/50 hover:bg-cyan-500/10"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-100">
                <span>Docker 私有入口</span>
                <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
              </div>
              <div className="mt-1.5 font-mono text-[11px] text-slate-400">localhost:8080</div>
            </a>

            <a
              href={BRAND_CONFIG.qmsDmsUrls.swaggerDocs}
              target="_blank"
              rel="noreferrer"
              className="flex flex-col justify-between rounded-xl border border-slate-700/80 bg-slate-900/80 p-3 transition hover:border-cyan-400/50 hover:bg-cyan-500/10"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-slate-100">
                <span>Swagger API 文档</span>
                <ExternalLink className="h-3.5 w-3.5 text-cyan-400" />
              </div>
              <div className="mt-1.5 font-mono text-[11px] text-slate-400">localhost:3000/api/docs</div>
            </a>
          </div>
        </div>

        {/* Copy command */}
        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-2.5 font-mono text-xs">
          <code className="truncate text-cyan-300">$ {dockerCmd}</code>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] text-slate-200 hover:border-cyan-400/50"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? '已复制' : '复制启动命令'}</span>
          </button>
        </div>

        {/* Built-in Demo Accounts Table */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-200">内置工厂全角色演示账号</span>
            <span className="font-mono text-[11px] text-slate-400">
              默认密码：<code className="text-cyan-300">Qms@2026</code>
            </span>
          </div>
          <div className="mt-2.5 max-h-52 overflow-y-auto rounded-xl border border-slate-800 bg-slate-950/75">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-800 bg-slate-900/80 text-[11px] text-slate-400">
                <tr>
                  <th className="px-3 py-2 font-mono">账号</th>
                  <th className="px-3 py-2">角色</th>
                  <th className="px-3 py-2">权限体验重点</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {BRAND_CONFIG.demoAccounts.map((acc) => (
                  <tr key={acc.username}>
                    <td className="px-3 py-2 font-mono text-cyan-300">{acc.username}</td>
                    <td className="px-3 py-2 font-medium text-slate-200">
                      {acc.name} · {acc.role}
                    </td>
                    <td className="px-3 py-2 text-slate-400">{acc.scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onBookDemo: () => void;
  onOpenTryQms: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onBookDemo,
  onOpenTryQms,
}) => {
  useEscapeClose(Boolean(product), onClose);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="glass-panel relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-cyan-500/30 p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          aria-label="关闭弹窗"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <span className="rounded-md bg-cyan-500/20 px-2.5 py-0.5 font-mono text-xs font-bold text-cyan-300">
            {product.code}
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-xs text-slate-300">
            {product.statusLabel}
          </span>
        </div>

        <h3 className="mt-3 text-2xl font-bold text-white">{product.name}</h3>
        <p className="mt-1 text-sm font-medium text-cyan-300">{product.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{product.description}</p>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {product.metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-center">
              <div className="font-mono text-base font-bold text-cyan-300">{m.value}</div>
              <div className="mt-1 text-[11px] text-slate-400">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">核心模块能力</div>
          <ul className="mt-3 space-y-2.5">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {product.standards.map((std) => (
            <span
              key={std}
              className="rounded border border-cyan-500/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] text-cyan-200"
            >
              {std}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookDemo();
            }}
            className="flex-1 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            预约该模块方案演示
          </button>
          {product.id === 'qms-dms' && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenTryQms();
              }}
              className="rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-200 transition hover:bg-cyan-500/20"
            >
              进入本地 QMS-DMS
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
