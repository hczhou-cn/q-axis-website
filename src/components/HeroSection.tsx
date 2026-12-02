import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Download,
  FileCheck2,
  Fingerprint,
  Lock,
  Play,
  QrCode,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BRAND_CONFIG, HERO_METRICS } from '../data/siteConfig';
import { TechCanvasBackdrop } from './TechCanvasBackdrop';

interface HeroSectionProps {
  onOpenDemo: () => void;
  onOpenTryQms: () => void;
}

type SimulatorTab = 'lifecycle' | 'scandoc' | 'ai' | 'audit';

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemo, onOpenTryQms }) => {
  const [activeTab, setActiveTab] = useState<SimulatorTab>('scandoc');
  const [scanMode, setScanMode] = useState<'effective' | 'obsolete'>('effective');
  const [hashVerified, setHashVerified] = useState(true);
  const [verifying, setVerifying] = useState(false);

  const handleReverifyHash = () => {
    setVerifying(true);
    setHashVerified(false);
    window.setTimeout(() => {
      setVerifying(false);
      setHashVerified(true);
    }, 650);
  };

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 sm:pt-36 lg:pb-28 lg:pt-40">
      {/* Precision layered background */}
      <div className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-80" />
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-cyan-500/12 blur-[140px]" />
      <div className="pointer-events-none absolute right-0 top-64 h-[380px] w-[420px] rounded-full bg-blue-600/12 blur-[130px]" />
      <TechCanvasBackdrop />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-500/30 bg-cyan-950/40 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-cyan-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-wide text-cyan-200">
                ISO 9001 · IATF 16949 · 先进制造质量基础设施
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              以工程级数字化
              <span className="mt-1 block text-gradient-cyan">重塑中国制造的质量底座</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              {BRAND_CONFIG.subSlogan}
            </p>

            {/* Key Value Pills */}
            <div className="mt-6 flex flex-wrap gap-2">
              {['旗舰产品 QMS-DMS 已正式发布', '企业微信原生融合', '密级隔离本地 AI', '外审零不符合项护航'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-slate-900/70 px-2.5 py-1 text-xs text-slate-300"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                    {tag}
                  </span>
                ),
              )}
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenDemo}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(6,182,212,0.38)] transition hover:brightness-110"
              >
                <span>预约工厂专属演示</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onOpenTryQms}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/75 px-5 py-3.5 text-sm font-medium text-slate-100 backdrop-blur-md transition hover:border-cyan-400/60 hover:bg-slate-800/80"
              >
                <Play className="h-4 w-4 fill-cyan-400 text-cyan-400" />
                <span>进入 QMS-DMS 体验环境</span>
              </button>
            </div>
          </div>

          {/* Right Interactive Live Cockpit Preview */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Outer Ambient Frame Glow */}
              <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-tr from-cyan-500/25 via-blue-500/15 to-emerald-500/20 blur-xl" />

              <div className="glass-panel relative overflow-hidden rounded-2xl shadow-[0_25px_80px_rgba(0,0,0,0.65)]">
                {/* Window Chrome */}
                <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-950/80 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                    <span className="ml-2 font-mono text-[11px] text-slate-400">
                      QMS-DMS v2.6 · 交互式实时预览台
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    PRIVATE CLOUD · LIVE
                  </div>
                </div>

                {/* Interactive Mode Switcher */}
                <div className="grid grid-cols-4 border-b border-slate-800/80 bg-slate-900/50 p-1.5">
                  {[
                    { id: 'scandoc' as const, label: '工位防错扫码', icon: QrCode },
                    { id: 'lifecycle' as const, label: '受控状态机', icon: FileCheck2 },
                    { id: 'ai' as const, label: '密级隔离 AI', icon: Cpu },
                    { id: 'audit' as const, label: '外审哈希链', icon: Fingerprint },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium transition ${
                          active
                            ? 'bg-cyan-500/15 text-cyan-200 ring-1 ring-cyan-400/40'
                            : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Viewport */}
                <div className="relative min-h-[348px] bg-engineering-grid-fine p-5">
                  {/* TAB 1: ScanDoc Shop-Floor QR Verification */}
                  {activeTab === 'scandoc' && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                            SCANDOC SHOP-FLOOR VERIFIER
                          </div>
                          <div className="text-sm font-semibold text-white">
                            点击模拟车间工位扫码：对比有效版与过期旧版拦截
                          </div>
                        </div>
                        <div className="inline-flex rounded-lg border border-slate-700/80 bg-slate-950/90 p-0.5 text-xs">
                          <button
                            type="button"
                            onClick={() => setScanMode('effective')}
                            className={`rounded-md px-2.5 py-1 font-medium transition ${
                              scanMode === 'effective'
                                ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            扫现行 V2.1
                          </button>
                          <button
                            type="button"
                            onClick={() => setScanMode('obsolete')}
                            className={`rounded-md px-2.5 py-1 font-medium transition ${
                              scanMode === 'obsolete'
                                ? 'bg-rose-500/25 text-rose-300 ring-1 ring-rose-500/40'
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            扫作废 V1.0
                          </button>
                        </div>
                      </div>

                      {/* Simulated Live Result Banner */}
                      <div
                        className={`relative overflow-hidden rounded-xl border p-4 transition-all duration-300 ${
                          scanMode === 'effective'
                            ? 'border-emerald-500/40 bg-emerald-950/35'
                            : 'border-rose-500/50 bg-rose-950/45'
                        }`}
                      >
                        <div className="animate-scan-beam pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-cyan-300/15 to-transparent" />
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <div
                              className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                                scanMode === 'effective'
                                  ? 'bg-emerald-500/20 text-emerald-300'
                                  : 'bg-rose-500/25 text-rose-300'
                              }`}
                            >
                              {scanMode === 'effective' ? (
                                <ShieldCheck className="h-5 w-5" />
                              ) : (
                                <ShieldAlert className="h-5 w-5" />
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <span
                                  className={`text-sm font-bold ${
                                    scanMode === 'effective' ? 'text-emerald-300' : 'text-rose-300'
                                  }`}
                                >
                                  {scanMode === 'effective'
                                    ? '✓ 现行有效受控文件 · 允许产线执行'
                                    : '✕ 已作废 OBSOLETE · 严禁用于生产！'}
                                </span>
                              </div>
                              <div className="mt-1 font-mono text-xs text-slate-300">
                                WI-PD-042 · {scanMode === 'effective' ? 'V2.1 (唯一有效版)' : 'V1.0 (已被 V2.1 替代)'}
                              </div>
                              <div className="mt-1 text-xs text-slate-400">
                                {scanMode === 'effective'
                                  ? '总装二车间 · 电机定子压装作业指导书（特殊特性 CC 管控）'
                                  : '拦截警报：该纸质作业指导书已于 2026-11-18 作废，请立即回收并切换至台账最新有效版 V2.1！'}
                              </div>
                            </div>
                          </div>
                          <div
                            className={`shrink-0 rounded-md border px-2.5 py-1 text-center font-mono text-[10px] font-bold tracking-wider ${
                              scanMode === 'effective'
                                ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                                : 'rotate-[-6deg] border-rose-400/60 bg-rose-500/20 text-rose-200'
                            }`}
                          >
                            {scanMode === 'effective' ? 'CONTROLLED' : 'OBSOLETE'}
                          </div>
                        </div>
                      </div>

                      {/* Metadata Grid */}
                      <div className="grid grid-cols-3 gap-2.5">
                        <div className="rounded-lg border border-slate-800 bg-slate-900/75 p-3">
                          <div className="text-[11px] text-slate-400">分发受控岗位</div>
                          <div className="mt-1 text-xs font-semibold text-slate-100">总装车间 · 班长/技师</div>
                        </div>
                        <div className="rounded-lg border border-slate-800 bg-slate-900/75 p-3">
                          <div className="text-[11px] text-slate-400">全员培训考核闭环</div>
                          <div className="mt-1 font-mono text-xs font-semibold text-emerald-400">24 / 24 (100%)</div>
                        </div>
                        <div className="rounded-lg border border-slate-800 bg-slate-900/75 p-3">
                          <div className="text-[11px] text-slate-400">下次复审预警</div>
                          <div className="mt-1 font-mono text-xs font-semibold text-cyan-300">2027-11-18</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: Controlled Document State Machine */}
                  {activeTab === 'lifecycle' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                            STRICT COMPLIANCE STATE MACHINE
                          </div>
                          <div className="text-sm font-semibold text-white">
                            不可绕过的合规状态机与职责分离（SoD）硬拦截
                          </div>
                        </div>
                        <span className="rounded-md border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                          SoD ENFORCED
                        </span>
                      </div>

                      <div className="grid grid-cols-5 gap-1.5 pt-1">
                        {[
                          { step: '01', name: '草稿起草', sub: '站内 A4 模板', done: true },
                          { step: '02', name: '企微评审', sub: 'Webhook 回调', done: true },
                          { step: '03', name: '批准签名', sub: '禁止自批拦截', done: true },
                          { step: '04', name: '培训达标', sub: '100% 考核', done: true },
                          { step: '05', name: '生效发布', sub: '旧版自动作废', active: true },
                        ].map((s) => (
                          <div
                            key={s.step}
                            className={`rounded-lg border p-2.5 text-center ${
                              s.active
                                ? 'border-cyan-400/60 bg-cyan-500/15 shadow-[0_0_20px_rgba(34,211,238,0.18)]'
                                : 'border-slate-800 bg-slate-900/75'
                            }`}
                          >
                            <div className="font-mono text-[10px] text-cyan-400">{s.step}</div>
                            <div className="mt-1 text-xs font-semibold text-white">{s.name}</div>
                            <div className="mt-0.5 text-[10px] text-slate-400">{s.sub}</div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-2 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 text-xs">
                        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                          <span className="font-mono text-slate-300">QP-753 · 文件控制程序 (V3.0)</span>
                          <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                            EFFECTIVE
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-slate-400">
                          <span>起草人：张伟（生产主管）</span>
                          <span>批准人：王磊（质量经理）</span>
                        </div>
                        <div className="flex items-center gap-2 rounded-lg border border-amber-500/25 bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-amber-200">
                          <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                          <span>内核级防越权：系统自动阻断起草人审批本人文件，普通员工接口层物理屏蔽草稿与作废版。</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: Air-gapped AI Diff & Ops Copilot */}
                  {activeTab === 'ai' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                            SECURITY-ISOLATED INDUSTRIAL AI
                          </div>
                          <div className="text-sm font-semibold text-white">
                            版本差异影响分析 · 客户图纸与特殊特性严禁外发
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-md border border-cyan-500/35 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-200">
                          <Lock className="h-3 w-3" />
                          内网本地推理
                        </span>
                      </div>

                      <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="inline-flex items-center gap-1.5 font-medium text-cyan-300">
                            <Sparkles className="h-3.5 w-3.5" />
                            AI 差异风险评估（V2.0 → V2.1）
                          </span>
                          <span className="rounded bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                            风险等级：高 · 涉及 CC 特性
                          </span>
                        </div>
                        <div className="mt-3 space-y-1.5 font-mono text-[11px]">
                          <div className="rounded bg-rose-500/10 px-2.5 py-1 text-rose-300">
                            - 第4.2条：压装保压压力 42 ± 2 kN，保压时间 3.0s
                          </div>
                          <div className="rounded bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
                            + 第4.2条：压装保压压力 45 ± 1.5 kN，保压时间 4.5s（关联 PFMEA #014）
                          </div>
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-slate-800 pt-2.5 text-[11px] text-slate-300">
                          <span>建议动作：自动触发「关键文件培训考核」，同步更新控制计划 CP-A04</span>
                          <span className="rounded border border-cyan-400/40 bg-cyan-500/15 px-2 py-0.5 text-cyan-200">
                            待人工确认入库
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-[11px] text-slate-400">
                        <span>模型与提示词版本：Local-DeepSeek-R1-Distill · Prompt v1.4</span>
                        <span className="font-mono text-emerald-400">0 字节外发公有云</span>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: External Audit Hash Chain */}
                  {activeTab === 'audit' && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                            TAMPER-PROOF SHA-256 AUDIT CHAIN
                          </div>
                          <div className="text-sm font-semibold text-white">
                            外审一键取证与数据库防篡改哈希链验真
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleReverifyHash}
                          className="rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-2.5 py-1 text-[11px] font-medium text-cyan-200 transition hover:bg-cyan-500/25"
                        >
                          {verifying ? '校验中...' : '重新校验哈希链'}
                        </button>
                      </div>

                      <div className="space-y-2 font-mono text-[11px]">
                        {[
                          { block: '#0481', action: 'FILE_PUBLISH · WI-PD-042 V2.1', hash: '9f84c2e1...a73b91d0', by: 'dcc_li' },
                          { block: '#0482', action: 'AUTO_OBSOLETE · WI-PD-042 V1.0', hash: '4a19e8f3...62c8e04f', by: 'SYSTEM' },
                          { block: '#0483', action: 'TRAINING_PASS · 24/24 SIGNED', hash: 'd307b5a9...f184c27e', by: 'emp_liu' },
                        ].map((row) => (
                          <div
                            key={row.block}
                            className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-2"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-cyan-400">{row.block}</span>
                              <span className="text-slate-200">{row.action}</span>
                            </div>
                            <span className="hidden text-slate-500 sm:inline">{row.hash}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-950/30 px-3.5 py-3">
                        <div className="flex items-center gap-2 text-xs">
                          <ShieldCheck className="h-4 w-4 text-emerald-400" />
                          <span className="font-medium text-emerald-200">
                            {verifying
                              ? '正在逐行比对 PostgreSQL 审计链哈希值...'
                              : hashVerified
                                ? '全库 483 条审计记录哈希链完整 · 零篡改验证通过'
                                : '等待校验'}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/20 px-2 py-1 font-mono text-[10px] font-semibold text-emerald-200">
                          <Download className="h-3 w-3" />
                          外审证据包.zip (10s)
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Telemetry Metrics Bar */}
        <div className="mt-16 grid grid-cols-2 gap-4 lg:mt-20 lg:grid-cols-4">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="glass-panel rounded-xl px-5 py-4 transition hover:border-cyan-500/35"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-gradient-cyan sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-slate-100">{metric.label}</div>
              <div className="mt-0.5 text-xs text-slate-400">{metric.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
