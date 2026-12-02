import React from 'react';
import {
  Check,
  Cpu,
  Database,
  HardDrive,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Webhook,
  X,
} from 'lucide-react';
import { COMPARISON_ROWS } from '../data/siteConfig';

export const ArchitectureSecuritySection: React.FC = () => {
  return (
    <section id="architecture" className="relative overflow-hidden py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            <Server className="h-3.5 w-3.5" />
            <span>ARCHITECTURE &amp; SECURITY · 工业级私有化架构</span>
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            现代工程技术栈，把数据主权 100% 留在工厂内网
          </h2>
          <p className="mt-3 text-base text-slate-400">
            告别臃肿难维护的传统老旧架构。全栈 TypeScript 工程化构建，单条 Docker Compose 指令即可在工厂本地服务器或私有云落地，同时提供零依赖本地演练模式。
          </p>
        </div>

        {/* Architecture Blueprint Visual */}
        <div className="glass-panel mt-12 overflow-hidden rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-5">
            <div>
              <span className="font-mono text-xs text-cyan-400">ON-PREMISE DEPLOYMENT TOPOLOGY</span>
              <h3 className="mt-1 text-lg font-bold text-white">工厂内网 Docker Compose 全栈私有化拓扑</h3>
            </div>
            <div className="flex flex-wrap gap-2 font-mono text-[11px]">
              <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
                AIR-GAPPED READY
              </span>
              <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-cyan-200">
                DOCKER COMPOSE v2
              </span>
            </div>
          </div>

          {/* 3-Layer Visual Blueprint */}
          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {/* Layer 1: Access & Integration */}
            <div className="relative rounded-xl border border-slate-800 bg-slate-950/75 p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-300">
                <Network className="h-4 w-4" />
                <span>01 · 接入层与生态融合</span>
              </div>
              <div className="mt-4 space-y-2.5">
                {[
                  { title: 'Vue 3 + TypeScript 多视图驾驶舱', sub: '管理层 / 文控员 / 员工 / 外审员只读视图' },
                  { title: 'ScanDoc 车间工位扫码端', sub: '手机/PAD 企微扫码 1 秒核验有效/作废' },
                  { title: '企业微信 & 外部 OA Webhook', sub: '扫码登录、通讯录同步、审批回调闭环' },
                ].map((node) => (
                  <div key={node.title} className="rounded-lg border border-slate-800/90 bg-slate-900/70 p-3">
                    <div className="text-xs font-semibold text-white">{node.title}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">{node.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Layer 2: Core Engine & AI Isolation */}
            <div className="relative rounded-xl border border-cyan-500/30 bg-gradient-to-b from-cyan-950/25 to-slate-950/85 p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-300">
                <Cpu className="h-4 w-4" />
                <span>02 · 合规内核与密级隔离 AI</span>
              </div>
              <div className="mt-4 space-y-2.5">
                {[
                  { title: 'NestJS 模块化合规引擎', sub: '严格状态机 · SoD 硬拦截 · Swagger /api/docs' },
                  { title: 'DLP 密级隔离 AI 网关', sub: '绝密/机密图纸严禁外发公有云，直连厂内本地模型' },
                  { title: 'Ops Copilot 智能运维中枢', sub: '自然语言只读巡检 + 写操作执行计划二次确认' },
                ].map((node) => (
                  <div key={node.title} className="rounded-lg border border-cyan-500/20 bg-slate-900/80 p-3">
                    <div className="text-xs font-semibold text-white">{node.title}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">{node.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Layer 3: Tamper-Proof Storage */}
            <div className="relative rounded-xl border border-slate-800 bg-slate-950/75 p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-300">
                <Database className="h-4 w-4" />
                <span>03 · 防篡改存储与加密归档</span>
              </div>
              <div className="mt-4 space-y-2.5">
                {[
                  { title: 'PostgreSQL 16 + 防篡改触发器', sub: '全文检索 + 禁止 UPDATE/DELETE 审计链' },
                  { title: 'MinIO 受控附件对象存储', sub: '动态水印渲染 + 历史作废版本永久留存' },
                  { title: 'Redis 7 实时会话与预警队列', sub: '复审到期 30 天预警与高并发扫码响应' },
                ].map((node) => (
                  <div key={node.title} className="rounded-lg border border-slate-800/90 bg-slate-900/70 p-3">
                    <div className="text-xs font-semibold text-white">{node.title}</div>
                    <div className="mt-0.5 text-[11px] text-slate-400">{node.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 3 Security Pillars */}
          <div className="mt-6 grid gap-4 border-t border-slate-800/80 pt-6 md:grid-cols-3">
            {[
              {
                icon: HardDrive,
                title: '100% 厂内物理部署',
                desc: '支持工厂机房服务器或专属私有云，数据库与图纸附件完全归属企业自有。',
              },
              {
                icon: Lock,
                title: '密级隔离零外泄',
                desc: '客户图纸、控制计划与 IATF 特殊特性强制走本地安全边界，杜绝公有云泄露隐患。',
              },
              {
                icon: Webhook,
                title: '开放 API 与低成本集成',
                desc: '标准化 RESTful API 与 Webhook 回调机制，轻松衔接企业现有 ERP / MES / OA。',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-cyan-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{item.title}</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Comparison Table: Traditional vs Q-AXIS */}
        <div className="mt-14">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                为什么成长型与专精特新制造企业放弃传统重型软件？
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                对比传统大型 QMS/PLM 与质枢智造新一代轻量化质量平台
              </p>
            </div>
            <ShieldCheck className="hidden h-7 w-7 text-cyan-400 sm:block" />
          </div>

          <div className="glass-panel mt-6 overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/90 text-xs">
                    <th className="px-6 py-4 font-mono font-semibold uppercase tracking-wider text-slate-400">
                      评估维度
                    </th>
                    <th className="px-6 py-4 font-semibold text-slate-400">传统重型 QMS / 共享网盘模式</th>
                    <th className="bg-cyan-500/10 px-6 py-4 font-semibold text-cyan-200">
                      质枢智造 · QMS-DMS 新一代平台
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.dimension} className="transition hover:bg-slate-900/40">
                      <td className="px-6 py-4 font-semibold text-white">{row.dimension}</td>
                      <td className="px-6 py-4 text-xs leading-relaxed text-slate-400">
                        <div className="flex items-start gap-2">
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400/80" />
                          <span>{row.traditional}</span>
                        </div>
                      </td>
                      <td className="bg-cyan-500/[0.04] px-6 py-4 text-xs font-medium leading-relaxed text-slate-100">
                        <div className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                          <span>{row.qaxis}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
