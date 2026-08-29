"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  TrendingUp,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  FileText,
  FileCheck,
  ChevronRight,
  ArrowRight,
  Eye,
  SlidersHorizontal,
  ShieldAlert,
  Mail,
} from "lucide-react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { AuditFlowPipeline } from "@/components/AuditFlowPipeline";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

// ─── Priority Cases Data ───────────────────────────────────────────────────────

interface CaseRowData {
  caseId: string;
  vendor: string;
  invoiceNo: string;
  issue: string;
  amount: number;
  riskTier: "High" | "Medium" | "Low";
  recommendedAction: string;
  actionIcon: "mail" | "eye" | "edit" | "trash" | "reverse";
  status: "Open" | "Investigating" | "Resolved";
}

const DASHBOARD_CASES: CaseRowData[] = [
  {
    caseId: "CASE-1001",
    vendor: "Vision Infotech Pvt. Ltd.",
    invoiceNo: "INV-2458",
    issue: "Missing Invoice",
    amount: 125000,
    riskTier: "High",
    recommendedAction: "Request Invoice",
    actionIcon: "mail",
    status: "Open",
  },
  {
    caseId: "CASE-1002",
    vendor: "Kalyani Traders",
    invoiceNo: "INV-1789",
    issue: "Invoice Mismatch",
    amount: 48500,
    riskTier: "Medium",
    recommendedAction: "Review & Verify",
    actionIcon: "eye",
    status: "Open",
  },
  {
    caseId: "CASE-1003",
    vendor: "Shree Enterprises",
    invoiceNo: "INV-3345",
    issue: "GST Rate Mismatch",
    amount: 36800,
    riskTier: "Medium",
    recommendedAction: "Correct & File",
    actionIcon: "edit",
    status: "Open",
  },
  {
    caseId: "CASE-1004",
    vendor: "Metro Electricals",
    invoiceNo: "INV-5586",
    issue: "Duplicate Invoice",
    amount: 28200,
    riskTier: "Low",
    recommendedAction: "Mark as Duplicate",
    actionIcon: "trash",
    status: "Investigating",
  },
  {
    caseId: "CASE-1005",
    vendor: "Alpha Services",
    invoiceNo: "INV-8891",
    issue: "Input Tax Blocked",
    amount: 22000,
    riskTier: "Low",
    recommendedAction: "Reverse ITC",
    actionIcon: "reverse",
    status: "Open",
  },
  {
    caseId: "CASE-1006",
    vendor: "Global Supplies",
    invoiceNo: "INV-6677",
    issue: "HSN Code Mismatch",
    amount: 18000,
    riskTier: "Low",
    recommendedAction: "Review & Correct",
    actionIcon: "edit",
    status: "Open",
  },
];

// ─── Financial Exposure Donut Data ───────────────────────────────────────────

const EXPOSURE_DATA = [
  { name: "High Risk", value: 125000, color: "#EF4444", pct: "40%" },
  { name: "Medium Risk", value: 112500, color: "#F59E0B", pct: "36%" },
  { name: "Low Risk", value: 75000, color: "#10B981", pct: "24%" },
];

export default function DashboardPage({
  params,
}: {
  params: Promise<{ runId: string }>;
}) {
  const { runId } = use(params);
  const router = useRouter();

  return (
    <DashboardLayout
      activeNav="dashboard"
      runId={runId}
      headerTitle="Good morning, Arjun 🖐️"
      headerSubtitle="Here's your AI audit summary"
    >
      <div className="space-y-6">
        {/* ── 1. Top KPI Hero Banner (Dark Command Surface) ──────────────────── */}
        <div className="relative overflow-hidden rounded-[24px] bg-[#0E1424] dark:bg-[#0D1220] border border-transparent dark:border-[#1E293B] p-6 sm:p-7 text-white shadow-xl transition-colors duration-200">
          {/* Ambient subtle glow mesh background */}
          <div className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.25)_0%,transparent_70%)] blur-[10px]" />
          <div className="pointer-events-none absolute bottom-0 left-1/4 h-32 w-80 bg-[radial-gradient(ellipse,rgba(79,110,247,0.2)_0%,transparent_70%)]" />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-800/80">
            {/* Metric 1: Overall Risk Score */}
            <div className="sm:pr-6 pt-4 sm:pt-0">
              <div className="flex items-center justify-between text-[11.5px] font-bold tracking-wider uppercase text-[#94A3B8] mb-2">
                <span className="flex items-center gap-1">
                  OVERALL RISK SCORE <span className="opacity-60 text-[10px]">ⓘ</span>
                </span>
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-rose-500/15 text-rose-400">
                  <ShieldAlert size={16} />
                </div>
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-[Manrope,sans-serif] text-[34px] font-extrabold leading-none text-white">
                  82
                </span>
                <span className="text-[18px] font-bold text-[#94A3B8]">/ 100</span>
                <span className="rounded-full bg-rose-500/20 border border-rose-500/30 px-2 py-0.5 text-[11px] font-extrabold text-rose-400">
                  HIGH RISK
                </span>
              </div>
              <p className="flex items-center gap-1 text-[12px] font-semibold text-rose-400 mt-2">
                <TrendingUp size={13} />
                <span>↑ 18 pts vs last audit</span>
              </p>
            </div>

            {/* Metric 2: ITC at Risk */}
            <div className="sm:px-6 pt-4 sm:pt-0">
              <div className="flex items-center justify-between text-[11.5px] font-bold tracking-wider uppercase text-[#94A3B8] mb-2">
                <span className="flex items-center gap-1">
                  ITC AT RISK <span className="opacity-60 text-[10px]">ⓘ</span>
                </span>
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/15 text-[#818CF8]">
                  <span className="font-bold text-[14px]">₹</span>
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-[Manrope,sans-serif] text-[34px] font-extrabold leading-none text-white">
                  ₹3,12,500
                </span>
              </div>
              <p className="text-[12px] text-[#94A3B8] mt-1">
                Potential loss if not addressed
              </p>
              <p className="flex items-center gap-1 text-[11.5px] font-semibold text-indigo-400 mt-1">
                <TrendingUp size={12} />
                <span>↑ 32% vs last audit</span>
              </p>
            </div>

            {/* Metric 3: Total Transactions */}
            <div className="sm:px-6 pt-4 sm:pt-0">
              <div className="flex items-center justify-between text-[11.5px] font-bold tracking-wider uppercase text-[#94A3B8] mb-2">
                <span className="flex items-center gap-1">
                  TOTAL TRANSACTIONS <span className="opacity-60 text-[10px]">ⓘ</span>
                </span>
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                  <RefreshCw size={15} />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-[Manrope,sans-serif] text-[34px] font-extrabold leading-none text-white">
                  25
                </span>
              </div>
              <div className="flex items-center gap-2 mt-2 text-[12px]">
                <span className="text-emerald-400 font-semibold">19 Matched</span>
                <span className="text-slate-600">|</span>
                <span className="text-amber-400 font-semibold">6 Discrepancies</span>
              </div>
            </div>

            {/* Metric 4: Documents Processed */}
            <div className="sm:pl-6 pt-4 sm:pt-0">
              <div className="flex items-center justify-between text-[11.5px] font-bold tracking-wider uppercase text-[#94A3B8] mb-2">
                <span className="flex items-center gap-1">
                  DOCUMENTS PROCESSED <span className="opacity-60 text-[10px]">ⓘ</span>
                </span>
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-purple-500/15 text-purple-400">
                  <FileCheck size={16} />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-[Manrope,sans-serif] text-[34px] font-extrabold leading-none text-white">
                  15
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 mt-2 text-[11px] font-semibold text-[#CBD5E1]">
                <span className="bg-slate-800/90 px-2 py-0.5 rounded-full">
                  14 Invoices
                </span>
                <span className="bg-slate-800/90 px-2 py-0.5 rounded-full">
                  1 Bank
                </span>
                <span className="bg-slate-800/90 px-2 py-0.5 rounded-full">
                  GSTR-2B
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── 2. Main 2-Column Section ───────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ── LEFT COLUMN (Audit Flow + Priority Cases Table) ─────────────── */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* PRIMARY COMPONENT: AUDIT FLOW (Reference 2) */}
            <AuditFlowPipeline
              onNodeClick={() => {
                router.push(`/audit/${runId}/processing`);
              }}
            />

            {/* PRIORITY CASES TABLE */}
            <div className="rounded-[22px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-6 shadow-[0_12px_30px_-15px_rgba(60,70,160,0.08)] transition-colors duration-200">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <h2 className="font-[Manrope,sans-serif] text-[16px] font-extrabold tracking-tight text-[#0E1630] dark:text-white">
                    PRIORITY CASES
                  </h2>
                  <span className="rounded-full bg-rose-50 dark:bg-rose-950/50 border border-rose-200/80 dark:border-rose-800 px-2.5 py-0.5 text-[11.5px] font-extrabold text-rose-600 dark:text-rose-400">
                    6 Open Cases
                  </span>
                </div>

                <Link
                  href="/cases"
                  className="inline-flex items-center gap-1 text-[13px] font-bold text-[#4F6EF7] dark:text-[#60A5FA] hover:underline"
                >
                  <span>View All Cases</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* Cases Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[13px]">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] dark:border-[#1E293B] text-[11.5px] font-extrabold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      <th className="pb-3 pr-3">Case ID</th>
                      <th className="pb-3 px-3">Vendor / Invoice</th>
                      <th className="pb-3 px-3">Issue</th>
                      <th className="pb-3 px-3 text-right">Amount</th>
                      <th className="pb-3 px-3 text-center">Risk</th>
                      <th className="pb-3 px-3">Recommended Action</th>
                      <th className="pb-3 px-3 text-center">Status</th>
                      <th className="pb-3 pl-2"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9] dark:divide-[#1E293B]">
                    {DASHBOARD_CASES.map((item) => (
                      <tr
                        key={item.caseId}
                        onClick={() => router.push(`/cases/GST-1042`)}
                        className="group hover:bg-[#F8FAFC] dark:hover:bg-[#151B2B] transition-colors cursor-pointer"
                      >
                        {/* Case ID */}
                        <td className="py-3.5 pr-3 font-mono font-bold text-[#0E1630] dark:text-white">
                          {item.caseId}
                        </td>

                        {/* Vendor */}
                        <td className="py-3.5 px-3">
                          <p className="font-semibold text-[#0E1630] dark:text-white group-hover:text-[#4F6EF7] dark:group-hover:text-[#60A5FA] transition-colors">
                            {item.vendor}
                          </p>
                          <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                            {item.invoiceNo}
                          </p>
                        </td>

                        {/* Issue */}
                        <td className="py-3.5 px-3 font-medium text-[#475569] dark:text-[#CBD5E1]">
                          {item.issue}
                        </td>

                        {/* Amount */}
                        <td className="py-3.5 px-3 text-right font-mono font-extrabold text-[#0E1630] dark:text-white">
                          ₹{item.amount.toLocaleString("en-IN")}
                        </td>

                        {/* Risk Tier Badge */}
                        <td className="py-3.5 px-3 text-center">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                              item.riskTier === "High"
                                ? "bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800"
                                : item.riskTier === "Medium"
                                ? "bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800"
                                : "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                            }`}
                          >
                            {item.riskTier}
                          </span>
                        </td>

                        {/* Recommended Action */}
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0E1630] dark:text-[#E2E8F0]">
                            {item.actionIcon === "mail" && (
                              <Mail size={14} className="text-[#4F6EF7] dark:text-[#60A5FA]" />
                            )}
                            {item.actionIcon === "eye" && (
                              <Eye size={14} className="text-amber-500" />
                            )}
                            {item.actionIcon === "edit" && (
                              <SlidersHorizontal size={14} className="text-indigo-500 dark:text-indigo-400" />
                            )}
                            {item.actionIcon === "trash" && (
                              <AlertTriangle size={14} className="text-slate-500" />
                            )}
                            {item.actionIcon === "reverse" && (
                              <RefreshCw size={14} className="text-purple-500 dark:text-purple-400" />
                            )}
                            <span>{item.recommendedAction}</span>
                          </div>
                        </td>

                        {/* Status */}
                        <td className="py-3.5 px-3 text-center">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-bold ${
                              item.status === "Open"
                                ? "bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400"
                                : item.status === "Investigating"
                                ? "bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400"
                                : "bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400"
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>

                        {/* Arrow */}
                        <td className="py-3.5 pl-2 text-right text-[#94A3B8] group-hover:text-[#4F6EF7] dark:group-hover:text-[#60A5FA] transition-colors">
                          <ChevronRight size={16} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN (Agent Workflow + Exposure + Recommended Action) ── */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* 1. AI AGENT WORKFLOW PANEL */}
            <div className="rounded-[22px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-6 shadow-[0_12px_30px_-15px_rgba(60,70,160,0.08)] transition-colors duration-200">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E2E8F0]/80 dark:border-[#1E293B]">
                <h3 className="font-[Manrope,sans-serif] text-[14.5px] font-extrabold uppercase tracking-tight text-[#0E1630] dark:text-white">
                  AI AGENT WORKFLOW
                </h3>
                <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                  Live Trace
                </span>
              </div>

              {/* 7 Workflow Steps */}
              <div className="space-y-3">
                {[
                  { num: "01", name: "PERCEIVE", desc: "Extracted data from all documents", time: "10:21 AM" },
                  { num: "02", name: "THINK", desc: "Structured and validated the data", time: "10:22 AM" },
                  { num: "03", name: "RECONCILE", desc: "Matched transactions & invoices", time: "10:24 AM" },
                  { num: "04", name: "INVESTIGATE", desc: "Deep dive on mismatches", time: "10:27 AM" },
                  { num: "05", name: "ANALYZE RISK", desc: "Calculated risk & ITC impact", time: "10:29 AM" },
                  { num: "06", name: "DECIDE", desc: "Determined recommended actions", time: "10:30 AM" },
                  { num: "07", name: "ACT", desc: "Generated action plan & drafts", time: "10:31 AM" },
                ].map((s) => (
                  <div key={s.num} className="flex items-start gap-3 text-[12.5px]">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] dark:bg-[#1E2238] font-mono text-[10.5px] font-extrabold text-[#4F6EF7] dark:text-[#60A5FA]">
                      {s.num}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-extrabold text-[#0E1630] dark:text-white">{s.name}</p>
                        <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">{s.time}</span>
                      </div>
                      <p className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8] truncate">{s.desc}</p>
                    </div>
                    <CheckCircle2 size={15} className="text-emerald-500 shrink-0 mt-0.5" />
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-[#E2E8F0]/80 dark:border-[#1E293B]">
                <Link
                  href={`/audit/${runId}/processing`}
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-bold text-[#4F6EF7] dark:text-[#60A5FA] hover:underline"
                >
                  <span>View Full Agent Trace</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* 2. FINANCIAL EXPOSURE (Donut Chart) */}
            <div className="rounded-[22px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-6 shadow-[0_12px_30px_-15px_rgba(60,70,160,0.08)] transition-colors duration-200">
              <h3 className="font-[Manrope,sans-serif] text-[14.5px] font-extrabold uppercase tracking-tight text-[#0E1630] dark:text-white mb-4">
                FINANCIAL EXPOSURE
              </h3>

              <div className="flex items-center gap-4">
                {/* Donut Chart */}
                <div className="relative h-32 w-32 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={EXPOSURE_DATA}
                        innerRadius={36}
                        outerRadius={56}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {EXPOSURE_DATA.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} stroke="transparent" />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(val: unknown) => [
                          `₹${Number(val).toLocaleString("en-IN")}`,
                          "Exposure",
                        ]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
                    <span className="font-[Manrope,sans-serif] text-[14px] font-extrabold text-[#0E1630] dark:text-white leading-none">
                      ₹3.12L
                    </span>
                    <span className="text-[9px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">Total ITC</span>
                  </div>
                </div>

                {/* Legend */}
                <div className="flex-1 flex flex-col gap-2.5 text-[12px]">
                  {EXPOSURE_DATA.map((item) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-[#64748B] dark:text-[#94A3B8] font-medium">{item.name}</span>
                      </div>
                      <span className="font-mono font-bold text-[#0E1630] dark:text-white">
                        ₹{item.value.toLocaleString("en-IN")}{" "}
                        <span className="text-[11px] text-[#94A3B8] dark:text-[#64748B]">({item.pct})</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. AI RECOMMENDED ACTION CARD */}
            <div className="rounded-[22px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-6 shadow-[0_12px_30px_-15px_rgba(60,70,160,0.08)] transition-colors duration-200">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-[Manrope,sans-serif] text-[14.5px] font-extrabold uppercase tracking-tight text-[#0E1630] dark:text-white">
                  AI RECOMMENDED ACTION
                </h3>
                <span className="rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800 px-2.5 py-0.5 text-[11px] font-bold text-[#4F6EF7] dark:text-[#60A5FA]">
                  Top Priority
                </span>
              </div>

              <div className="flex items-start gap-3.5 mb-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] bg-blue-50 dark:bg-blue-950/60 text-[#4F6EF7] dark:text-[#60A5FA]">
                  <FileText size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-[Manrope,sans-serif] text-[15px] font-extrabold text-[#0E1630] dark:text-white">
                      Request Missing Invoice
                    </h4>
                    <span className="rounded-full bg-rose-50 dark:bg-rose-950/50 px-2 py-0.5 text-[10px] font-extrabold text-rose-600 dark:text-rose-400">
                      High Impact
                    </span>
                  </div>
                  <p className="text-[12px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                    3 invoices missing for transactions worth
                  </p>
                  <p className="font-[Manrope,sans-serif] text-[20px] font-extrabold text-[#0E1630] dark:text-white mt-1">
                    ₹1,97,500
                  </p>
                </div>
              </div>

              <p className="text-[12px] text-[#64748B] dark:text-[#94A3B8] leading-relaxed mb-4">
                Request invoices from vendors to claim eligible ITC and avoid potential loss.
              </p>

              <Link
                href="/cases/GST-1042"
                className="flex items-center justify-center gap-2 w-full rounded-full bg-gradient-to-r from-[#4F6EF7] to-[#8B5CF6] py-3 text-[13.5px] font-bold text-white shadow-[0_10px_24px_-8px_rgba(90,90,247,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-8px_rgba(90,90,247,0.65)]"
              >
                <span>Review Action Plan</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
