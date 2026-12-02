import React from 'react';
import {
  ArrowRight,
  Award,
  Compass,
  FileSpreadsheet,
  Rocket,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/siteConfig';

interface CompanyVisionSectionProps {
  onOpenDemo: () => void;
  onOpenTryQms: () => void;
}

const ONBOARDING_STEPS = [
  {
    day: 'DAY 01',
    title: 'Docker 一键交付 & 存量导入',
    desc: '10 分钟完成内网私有化部署；使用标准 Excel 模板一键批量校验导入工厂现有受控总账。',
    icon: FileSpreadsheet,
  },
  {
    day: 'DAY 03',
    title: '企微组织同步 & 审批流打通',
    desc: '配置企微 CorpID 自动同步部门与岗位，通过 Webhook 或过渡期登记无缝承接既有审批流。',
    icon: Users,
  },
  {
    day: 'DAY 05',
    title: '车间二维码部署 & 模拟演练',
    desc: '为产线核心工位印制受控核验二维码，开展文控员发布、班组长扫码与外审取证演练。',
    icon: ShieldCheck,
  },
  {
    day: 'DAY 07',
    title: '全厂正式上线运行',
    desc: '开启 30 天复审自动预警、SHA-256 审计追踪与密级隔离 AI 助手，正式进入零差错文控时代。',
    icon: Rocket,
  },
];

export const CompanyVisionSection: React.FC<CompanyVisionSectionProps> = ({
  onOpenDemo,
  onOpenTryQms,
}) => {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/25 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Company Story & Engineering Values */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              <Compass className="h-3.5 w-3.5" />
              <span>ABOUT {BRAND_CONFIG.companyNameEn} · 关于我们</span>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              源于制造一线工程实践，
              <span className="block text-gradient-cyan">做工厂真正用得起的精密工业软件</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300/90">
              中国拥有全球最完整的制造业产业链，但大量 100–500 人规模的专精特新与汽车供应链企业，仍夹在“百万级重型洋软件买不起”与“Excel + 微信群管理一审就崩”的两难之中。
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              <strong className="text-slate-200">{BRAND_CONFIG.companyName}</strong>
              由资深工业软件架构师与制造体系质量专家联合创立。我们坚信，优秀的工业软件不该把一线工程师困在繁琐的表单里，而应像一台精密的数控机床一样——开箱稳定、逻辑严密、把合规红线沉淀进每一行代码，让好质量成为工厂的自然习惯。
            </p>
          </div>

          {/* Right Engineering Principles Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {[
              {
                code: '01 / RIGOR',
                title: '合规红线不可妥协',
                desc: '每条状态机、权限边界与哈希链均经过全链路自动化 E2E 合规验收，经得起严苛外审考验。',
              },
              {
                code: '02 / PRAGMATIC',
                title: '产线零阻力落地',
                desc: '围绕企业微信与扫码场景设计，不强迫工人改变习惯，让车间班长 3 分钟即可熟练上手。',
              },
              {
                code: '03 / SOVEREIGNTY',
                title: '坚定守护工业数据主权',
                desc: '坚持内网私有化交付与密级隔离本地 AI，绝不触碰客户核心图纸与工艺机密红线。',
              },
              {
                code: '04 / EVOLUTION',
                title: '与制造企业共同演进',
                desc: '从 QMS-DMS 起步，向 CAPA、SPC、MSA 与工业 AI 持续演进，成为工厂长期可信赖的数字质量伙伴。',
              },
            ].map((val) => (
              <div
                key={val.code}
                className="glass-panel rounded-2xl p-5 transition hover:border-cyan-500/35"
              >
                <div className="font-mono text-[11px] font-semibold text-cyan-400">{val.code}</div>
                <div className="mt-2 text-base font-bold text-white">{val.title}</div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 7-Day Rapid Factory Delivery Timeline */}
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                RAPID DELIVERY · 标准化极速交付
              </div>
              <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                7 天完成从零到全厂合规上线
              </h3>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/70 px-3.5 py-1.5 text-xs text-slate-300">
              <Award className="h-4 w-4 text-cyan-400" />
              <span>交付顾问 1 对 1 协助存量台账清洗与外审演练</span>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ONBOARDING_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.day}
                  className="glass-panel relative rounded-2xl p-5 transition hover:border-cyan-500/35"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-cyan-500/15 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">
                      {step.day}
                    </span>
                    <Icon className="h-5 w-5 text-slate-400" />
                  </div>
                  <div className="mt-4 text-base font-bold text-white">{step.title}</div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{step.desc}</p>
                  {index < ONBOARDING_STEPS.length - 1 && (
                    <div className="pointer-events-none absolute -right-2.5 top-1/2 hidden h-0.5 w-5 bg-gradient-to-r from-cyan-500/60 to-transparent lg:block" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* High-Conversion Final CTA Banner */}
        <div className="relative mt-20 overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-[#0B1528] via-[#091224] to-[#061826] p-8 shadow-[0_30px_90px_rgba(6,182,212,0.16)] sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-55" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-cyan-500/20 blur-[110px]" />
          <div className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-blue-600/20 blur-[110px]" />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 font-mono text-xs text-cyan-200">
              READY FOR YOUR NEXT ISO 9001 / IATF 16949 AUDIT?
            </div>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              让下一次体系外审，成为工厂展示管理实力的舞台
            </h2>
            <p className="mt-4 text-base text-slate-300">
              预约 30 分钟一对一线上/入厂实机演示，现场体验工位扫码防错、SHA-256 哈希链验真与 10 秒外审证据包导出，免费获取贵司专属私有化部署评估方案。
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onOpenDemo}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(6,182,212,0.4)] transition hover:brightness-110"
              >
                <span>立即预约产品演示</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={onOpenTryQms}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-600/80 bg-slate-900/80 px-6 py-3.5 text-sm font-medium text-slate-100 backdrop-blur-md transition hover:border-cyan-400/60 hover:text-cyan-200"
              >
                <span>直接启动本地 QMS-DMS 体验</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
