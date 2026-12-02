import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Factory,
  FileCode2,
  Shield,
  Wrench,
} from 'lucide-react';
import { INDUSTRY_CASES } from '../data/siteConfig';

const INDUSTRY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  auto: Factory,
  precision: Wrench,
  electronics: Cpu,
  medical: Shield,
};

export const IndustrySolutionsSection: React.FC<{ onOpenDemo: () => void }> = ({ onOpenDemo }) => {
  const [activeId, setActiveId] = useState(INDUSTRY_CASES[0].id);
  const current = INDUSTRY_CASES.find((c) => c.id === activeId) ?? INDUSTRY_CASES[0];

  return (
    <section id="industries" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            <Factory className="h-3.5 w-3.5" />
            <span>INDUSTRY SOLUTIONS · 深耕制造场景</span>
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            懂制造工艺，更懂审核员的每一项严苛条款
          </h2>
          <p className="mt-3 text-base text-slate-400">
            覆盖汽车供应链、精密机加工、电子装配与医疗器械等高合规制造行业，开箱适配行业标准体系文件结构。
          </p>
        </div>

        {/* Industry Selector Tabs */}
        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {INDUSTRY_CASES.map((item) => {
            const Icon = INDUSTRY_ICONS[item.id] ?? Factory;
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`group flex flex-col items-start rounded-xl border p-4 text-left transition-all ${
                  active
                    ? 'border-cyan-400/60 bg-cyan-500/12 shadow-[0_10px_30px_rgba(6,182,212,0.14)]'
                    : 'border-slate-800/90 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900/80'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <Icon className={`h-5 w-5 ${active ? 'text-cyan-300' : 'text-slate-400 group-hover:text-slate-200'}`} />
                  <span className="font-mono text-[10px] text-slate-500">{item.standard}</span>
                </div>
                <div className={`mt-3 text-sm font-bold ${active ? 'text-white' : 'text-slate-200'}`}>
                  {item.name}
                </div>
                <div className="mt-0.5 font-mono text-[10px] tracking-wider text-slate-500">{item.enName}</div>
              </button>
            );
          })}
        </div>

        {/* Active Industry Showcase Card */}
        <div className="glass-panel mt-6 overflow-hidden rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Pain Points vs Solutions */}
            <div className="space-y-6 lg:col-span-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-300">
                  {current.standard}
                </div>
                <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">{current.headline}</h3>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {/* Pain Points */}
                <div className="rounded-xl border border-rose-500/20 bg-rose-950/15 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-300">
                    <AlertCircle className="h-4 w-4" />
                    <span>传统工厂常见痛点</span>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {current.painPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Q-AXIS Solutions */}
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/15 p-5">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>质枢智造落地方案</span>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {current.solutions.map((sol) => (
                      <li key={sol} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Quantified Outcomes & Standard Doc Templates */}
            <div className="flex flex-col justify-between space-y-5 lg:col-span-4">
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                  MEASURABLE FACTORY ROI
                </div>
                <div className="mt-4 space-y-3">
                  {current.outcomes.map((o) => (
                    <div
                      key={o.label}
                      className="flex items-baseline justify-between border-b border-slate-800/80 pb-2.5 last:border-b-0 last:pb-0"
                    >
                      <span className="text-xs text-slate-400">{o.label}</span>
                      <span className="font-mono text-xl font-bold text-gradient-cyan">{o.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                  <FileCode2 className="h-3.5 w-3.5 text-cyan-400" />
                  <span>预置行业受控模板示例</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {current.typicalDocs.map((doc) => (
                    <span
                      key={doc}
                      className="rounded-md border border-slate-700/80 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {doc}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="mt-5 w-full rounded-lg border border-cyan-500/40 bg-cyan-500/15 py-2.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
                >
                  获取「{current.name}」完整方案资料
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
