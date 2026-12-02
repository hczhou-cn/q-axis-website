import React, { useState } from 'react';
import {
  Bot,
  CheckCircle2,
  FileArchive,
  FileEdit,
  GraduationCap,
  Lock,
  QrCode,
  ShieldCheck,
  Terminal,
} from 'lucide-react';

interface Pillar {
  id: string;
  tag: string;
  title: string;
  shortDesc: string;
  icon: React.ComponentType<{ className?: string }>;
  clause: string;
  bullets: string[];
  highlightMetric: string;
  highlightLabel: string;
  codePreview: string[];
}

const QMS_PILLARS: Pillar[] = [
  {
    id: 'redlines',
    tag: 'PILLAR 01',
    title: '不可绕过的合规红线（SoD & 一人一版）',
    shortDesc: '把体系条款硬编码进接口与权限层，从源头消灭人为违规。',
    icon: ShieldCheck,
    clause: 'IATF 16949 §7.5.3.2',
    bullets: [
      '起草人与批准人职责分离（SoD）：系统强制校验，起草人永无法审批本人提交的文件',
      '一人一版物理隔离：产线普通员工在后端 API 层即屏蔽草稿与作废版，永远只见本岗位唯一有效版',
      '原子化发布事务：新版点击生效瞬间自动作废旧版并盖上红色斜水印，杜绝“双有效版”并存',
    ],
    highlightMetric: '0 越权',
    highlightLabel: '内核级权限隔离保障',
    codePreview: [
      'CHECK SoD_POLICY(drafter_id != approver_id)  => PASS',
      'CHECK EMPLOYEE_SCOPE(role == EMPLOYEE)       => ONLY_EFFECTIVE_V2.1',
      'TX_ATOMIC: PUBLISH(V2.1) && OBSOLETE(V1.0)   => COMMITTED',
    ],
  },
  {
    id: 'scandoc',
    tag: 'PILLAR 02',
    title: 'ScanDoc 产线工位二维码实时防错',
    shortDesc: '纸质作业指导书与数字化受控台账实时绑定，一扫辨真伪。',
    icon: QrCode,
    clause: '防误用过期文件',
    bullets: [
      '每份受控文件自动生成唯一防伪核验二维码，打印张贴至产线看板或夹入工位文件夹',
      '产线班长、巡检员或外审员用企微/微信一扫，实时比对台账最新状态',
      '有效版亮绿灯展示最新参数；若文件已被修订作废，立即全屏红框警告“已作废 OBSOLETE · 严禁使用”',
    ],
    highlightMetric: '1 秒',
    highlightLabel: '车间现场扫码验真',
    codePreview: [
      'GET /scan/WI-PD-042?rev=V1.0  => HTTP 200',
      'STATUS: OBSOLETE | SUPERSEDED_BY: V2.1 (2026-11-18)',
      'ALERT_BANNER: "✕ 已作废 OBSOLETE · 严禁用于现场生产！"',
    ],
  },
  {
    id: 'audit-pack',
    tag: 'PILLAR 03',
    title: '外审 10 秒一键导出 ZIP 证据包与哈希链',
    shortDesc: '外审员登录专属只读视图，现场验真防篡改并打包全套合规证据。',
    icon: FileArchive,
    clause: '零篡改审计追踪',
    bullets: [
      'PostgreSQL 底层内建审计表防篡改触发器，叠加逐条关联的 SHA-256 哈希链，随时一键验真',
      '外审员专属账号全局只读，可对比查阅有效/作废水印版、电子签名哈希及完整操作履历',
      '点击“一键导出外审证据包”，10 秒自动打包有效/作废总账 Excel、培训记录、AI 确认存档与 HTML 总览报告',
    ],
    highlightMetric: '10 秒',
    highlightLabel: '外审全套 ZIP 证据交付',
    codePreview: [
      'VERIFY_HASH_CHAIN(blocks: 1..483)  => INTEGRITY 100%',
      'PACKING: ledger.xlsx + audit_chain.json + signatures.pdf',
      'EXPORT_READY: audit-evidence-2026Q4.zip (SHA-256 signed)',
    ],
  },
  {
    id: 'training',
    tag: 'PILLAR 04',
    title: '关键文件“培训合格才生效”硬闭环',
    shortDesc: '改版不再是发一封没人看的邮件，让每一次工艺变更真正落地到人。',
    icon: GraduationCap,
    clause: 'ISO 9001 §7.2 / §7.3',
    bullets: [
      '对涉及安全件、特殊特性（CC/SC）的关键文件勾选“培训合格才生效”',
      '批准后系统自动按岗位分发范围生成培训任务，员工在线阅读确认并完成随堂测验',
      '培训通过率未达 100% 时系统硬拦截生效按钮；复审到期前 30 天自动橙色预警、逾期标红',
    ],
    highlightMetric: '100%',
    highlightLabel: '关键工序变更宣贯闭环',
    codePreview: [
      'POLICY: REQUIRE_100%_TRAINING_BEFORE_EFFECTIVE = true',
      'PROGRESS: 总装二车间 (24/24 已阅读且随堂测验 ≥ 90分)',
      'GATE_STATUS: UNLOCKED => READY TO PUBLISH V2.1',
    ],
  },
  {
    id: 'wecom',
    tag: 'PILLAR 05',
    title: '企业微信原生融合 + 站内 A4 受控编辑',
    shortDesc: '保留工厂现有办公与审批习惯，零阻力让一线主管和员工真正用起来。',
    icon: FileEdit,
    clause: '7 天轻量化落地',
    bullets: [
      '企业微信扫码一键登录 + 部门与人员通讯录定时同步，无需记忆多套账号密码',
      '支持 100% 站内 A4 纸张受控富文本编辑、标准模板套用（QM/QP/WI/FM/EX）与自动受控页眉/印章',
      '打通企业既有 OA / 企微审批流 Webhook 回调，也支持过渡期文控员手工登记防篡改签名',
    ],
    highlightMetric: '0 门槛',
    highlightLabel: '企微扫码直达工位文控',
    codePreview: [
      'WECOM_SYNC: 8 部门 / 186 名员工通讯录已实时对齐',
      'WEBHOOK_CALLBACK: /api/approvals/webhook/callback [200 OK]',
      'FORMAT_LINT: 编号前缀 ✓ | 受控页眉 ✓ | 必填章节 ✓',
    ],
  },
  {
    id: 'ai-ops',
    tag: 'PILLAR 06',
    title: '密级隔离 AI 助手 & Ops Copilot 智能运维',
    shortDesc: '严守工业图纸保密底线，用自然语言赋能文控审查与系统运维。',
    icon: Bot,
    clause: '客户图纸零外发',
    bullets: [
      '密级隔离网关：绝密/机密级客户图纸与 IATF 特殊特性自动阻断公有云外发，仅走厂内本地模型',
      'AI 差异影响分析、全库向量重复/冲突查重、模板补全，且强制走“建议档 → 人工确认”留痕存档',
      '内置 Ops Copilot 智能运维机器人：自然语言完成巡检诊断，写操作生成执行计划预览卡二次确认',
    ],
    highlightMetric: '0 字节',
    highlightLabel: '涉密图纸外发公有云',
    codePreview: [
      'DLP_GATEWAY: doc.secretLevel == CONFIDENTIAL => LOCAL_LLM_ONLY',
      'AI_DIFF: 检测到保压压力公差收紧，建议联动更新 CP-A04',
      'OPS_COPILOT: "巡检复审逾期文件" => 生成只读诊断报告',
    ],
  },
];

export const QmsDmsShowcaseSection: React.FC<{ onOpenTryQms: () => void }> = ({ onOpenTryQms }) => {
  const [selectedId, setSelectedId] = useState<string>(QMS_PILLARS[0].id);
  const current = QMS_PILLARS.find((p) => p.id === selectedId) ?? QMS_PILLARS[0];
  const CurrentIcon = current.icon;

  return (
    <section id="qms-dms" className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      <div className="pointer-events-none absolute left-0 top-1/3 h-96 w-96 rounded-full bg-cyan-500/8 blur-[130px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            <Lock className="h-3.5 w-3.5" />
            <span>FLAGSHIP DEEP DIVE · QMS-DMS 核心引擎</span>
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            专为制造现场打磨的 6 大合规工程能力
          </h2>
          <p className="mt-3 text-base text-slate-400">
            每一项功能都源自真实工厂外审痛点，不做华而不实的“PPT 功能”，而是用不可绕过的软件机制守住质量红线。
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left Interactive Pillar Selector */}
          <div className="space-y-2.5 lg:col-span-5">
            {QMS_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const active = pillar.id === selectedId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedId(pillar.id)}
                  className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${
                    active
                      ? 'border-cyan-400/50 bg-gradient-to-r from-cyan-500/15 via-slate-900/90 to-slate-900/70 shadow-[0_8px_30px_rgba(6,182,212,0.12)]'
                      : 'border-slate-800/80 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/70'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                      active
                        ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-300'
                        : 'border-slate-800 bg-slate-950/70 text-slate-400'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold text-cyan-400">{pillar.tag}</span>
                      <span className="font-mono text-[10px] text-slate-500">{pillar.clause}</span>
                    </div>
                    <div className={`mt-0.5 text-sm font-semibold ${active ? 'text-white' : 'text-slate-200'}`}>
                      {pillar.title}
                    </div>
                    <div className="mt-1 line-clamp-1 text-xs text-slate-400">{pillar.shortDesc}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Engineering Panel */}
          <div className="lg:col-span-7">
            <div className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/15 text-cyan-300">
                      <CurrentIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-mono text-xs text-cyan-400">
                        {current.tag} · {current.clause}
                      </div>
                      <h3 className="mt-0.5 text-xl font-bold text-white sm:text-2xl">{current.title}</h3>
                    </div>
                  </div>
                  <div className="rounded-xl border border-cyan-500/25 bg-cyan-950/35 px-4 py-2 text-right">
                    <div className="font-mono text-xl font-bold text-cyan-300">{current.highlightMetric}</div>
                    <div className="text-[11px] text-slate-400">{current.highlightLabel}</div>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">{current.shortDesc}</p>

                <ul className="mt-6 space-y-3.5">
                  {current.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 rounded-xl border border-slate-800/70 bg-slate-950/55 p-3.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>

                {/* Live Engine Policy Trace Box */}
                <div className="mt-6 overflow-hidden rounded-xl border border-slate-800 bg-[#04070F]">
                  <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-900/70 px-4 py-2">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                      <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                      <span>QMS-DMS ENGINE RUNTIME TRACE</span>
                    </div>
                    <span className="font-mono text-[10px] text-emerald-400">ENFORCED</span>
                  </div>
                  <div className="space-y-1.5 p-4 font-mono text-xs">
                    {current.codePreview.map((line, i) => (
                      <div key={line} className="flex gap-3">
                        <span className="select-none text-slate-600">0{i + 1}</span>
                        <span className={i === current.codePreview.length - 1 ? 'text-cyan-300' : 'text-slate-300'}>
                          {line}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5">
                <span className="text-xs text-slate-400">
                  支持完整 E2E 自动化红线验收测试，开箱内置 6 类真实工厂演示角色
                </span>
                <button
                  type="button"
                  onClick={onOpenTryQms}
                  className="rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
                >
                  立即体验该功能 →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
