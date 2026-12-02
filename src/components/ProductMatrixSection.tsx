import React from 'react';
import {
  Activity,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  FileText,
  Gauge,
  GitBranch,
  Layers,
  Sparkles,
} from 'lucide-react';
import { PRODUCT_MATRIX, ProductItem } from '../data/siteConfig';

interface ProductMatrixSectionProps {
  onSelectProduct: (product: ProductItem) => void;
  onOpenTryQms: () => void;
}

const PRODUCT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'qms-dms': FileText,
  'qms-capa': GitBranch,
  'qms-spc': Activity,
  'qms-msa': Gauge,
  'q-ai': Bot,
};

export const ProductMatrixSection: React.FC<ProductMatrixSectionProps> = ({
  onSelectProduct,
  onOpenTryQms,
}) => {
  const flagship = PRODUCT_MATRIX.find((p) => p.featured)!;
  const others = PRODUCT_MATRIX.filter((p) => !p.featured);

  return (
    <section id="products" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              <Layers className="h-3.5 w-3.5" />
              <span>PRODUCT SUITE · 工业质量产品矩阵</span>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              统一质量数据底座，按需组合的制造软件矩阵
            </h2>
            <p className="mt-3 text-base text-slate-400">
              以旗舰 <strong className="text-slate-200">QMS-DMS 质量体系文控</strong> 为核心切入口，低门槛快速见效，并可平滑扩展至 8D 不合格品闭环、SPC 过程控制、计量器具管理与私有化工业 AI 中枢。
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>统一组织架构 · 统一企微入口 · 统一审计哈希链</span>
          </div>
        </div>

        {/* Bento Layout */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Flagship Product Card (Spans 12 cols on lg with split layout) */}
          <div className="glass-panel glass-panel-hover relative overflow-hidden rounded-2xl border-cyan-500/30 p-6 sm:p-8 lg:col-span-12">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-500/15 blur-[90px]" />
            <div className="pointer-events-none absolute bottom-0 left-1/3 h-40 w-80 rounded-full bg-blue-600/10 blur-[80px]" />

            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-md bg-cyan-500/20 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300 ring-1 ring-cyan-400/40">
                    {flagship.code} · FLAGSHIP
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 text-xs font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {flagship.statusLabel}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">{flagship.name}</h3>
                <p className="mt-1.5 text-sm font-medium text-cyan-300">{flagship.subtitle}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {flagship.description}
                </p>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {flagship.highlights.slice(0, 4).map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#qms-dms"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(6,182,212,0.3)] transition hover:brightness-110"
                  >
                    <span>深入探索 QMS-DMS 核心能力</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={onOpenTryQms}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    <span>打开本地 QMS-DMS 演示环境</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(flagship)}
                    className="px-3 py-2 text-xs font-medium text-slate-400 underline-offset-4 transition hover:text-cyan-300 hover:underline"
                  >
                    查看完整规格书
                  </button>
                </div>
              </div>

              {/* Right Metrics & Compliance Card */}
              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-xl border border-slate-800/90 bg-slate-950/75 p-5">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <span className="font-mono text-xs text-slate-400">COMPLIANCE BENCHMARK</span>
                    <span className="font-mono text-[11px] text-cyan-400">PRODUCTION READY</span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {flagship.metrics.map((m) => (
                      <div key={m.label} className="rounded-lg border border-slate-800/80 bg-slate-900/60 p-3 text-center">
                        <div className="font-mono text-base font-bold text-white sm:text-lg">{m.value}</div>
                        <div className="mt-1 text-[11px] text-slate-400">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {flagship.standards.map((std) => (
                      <span
                        key={std}
                        className="rounded border border-cyan-500/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-200"
                      >
                        {std}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800/80 bg-gradient-to-r from-slate-900/90 to-cyan-950/30 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-cyan-200">
                    <Sparkles className="h-4 w-4 text-cyan-400" />
                    <span>为什么 90% 的制造企业选择从 QMS-DMS 起步？</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    文件控制是 ISO 9001 与 IATF 16949 外审最高频失分点，且与全厂每个岗位直接相关。7 天快速上线受控文控，能以最低成本迅速建立数字化质量底座，再按需激活 CAPA 与 SPC。
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Ecosystem Modules Grid */}
          {others.map((product) => {
            const Icon = PRODUCT_ICONS[product.id] ?? FileText;
            const isBeta = product.status === 'BETA';
            return (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProduct(product);
                  }
                }}
                className="glass-panel glass-panel-hover group flex cursor-pointer flex-col justify-between rounded-2xl p-6 text-left lg:col-span-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 text-cyan-400 transition group-hover:border-cyan-400/50 group-hover:bg-cyan-500/10">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-400">{product.code}</span>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        isBeta
                          ? 'border border-cyan-500/35 bg-cyan-500/15 text-cyan-200'
                          : 'border border-slate-700 bg-slate-800/80 text-slate-300'
                      }`}
                    >
                      {product.statusLabel}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-white transition group-hover:text-cyan-200">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-400">{product.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300/90">{product.description}</p>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {product.standards.slice(0, 2).map((s) => (
                        <span
                          key={s}
                          className="rounded border border-slate-800 bg-slate-950/70 px-2 py-0.5 font-mono text-[10px] text-slate-400"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-cyan-400 transition group-hover:translate-x-0.5">
                      <span>产品详情</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
