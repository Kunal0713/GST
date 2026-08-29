"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ShieldAlert,
  CheckCircle2,
  FileText,
  Clock,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Send,
  Copy,
  Check,
  Sparkles,
  ArrowRight,
  Database,
  GitMerge,
  Search,
  BookOpen,
  BarChart2,
  Zap,
} from "lucide-react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { MOCK_AGENT_EVENTS } from "@/lib/fixtures/agent-events";
import { MOCK_CASE_DETAIL } from "@/lib/fixtures/cases";

const STEP_ICONS: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
  DATA_EXTRACTION: { icon: Database, color: "#4F6EF7", bg: "bg-blue-50 dark:bg-blue-950/60" },
  RECONCILIATION: { icon: GitMerge, color: "#8B5CF6", bg: "bg-purple-50 dark:bg-purple-950/60" },
  INVESTIGATION: { icon: Search, color: "#F59E0B", bg: "bg-amber-50 dark:bg-amber-950/60" },
  GST_RULES: { icon: BookOpen, color: "#06B6D4", bg: "bg-cyan-50 dark:bg-cyan-950/60" },
  RISK_ASSESSMENT: { icon: BarChart2, color: "#EF4444", bg: "bg-rose-50 dark:bg-rose-950/60" },
  DECISION: { icon: CheckCircle2, color: "#10B981", bg: "bg-emerald-50 dark:bg-emerald-950/60" },
  ACTION: { icon: Zap, color: "#F59E0B", bg: "bg-amber-50 dark:bg-amber-950/60" },
};

export default function CaseDetailPage({
  params,
}: {
  params: Promise<{ caseId: string }>;
}) {
  const { caseId } = use(params);
  const router = useRouter();

  // State
  const [expandedReasoning, setExpandedReasoning] = useState<Record<string, boolean>>({});
  const [actionStatus, setActionStatus] = useState<"DRAFT" | "APPROVED">("DRAFT");
  const [copied, setCopied] = useState(false);

  const toggleReasoning = (id: string) => {
    setExpandedReasoning((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyDraft = () => {
    navigator.clipboard.writeText(MOCK_CASE_DETAIL.action_preview.draft_content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <DashboardLayout activeNav="cases">
      <div className="space-y-6">
        {/* Back Link */}
        <div className="flex items-center justify-between">
          <Link
            href="/cases"
            className="inline-flex items-center gap-2 text-[13px] font-bold text-[#64748B] dark:text-[#94A3B8] hover:text-[#4F6EF7] dark:hover:text-[#60A5FA] transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Back to Cases</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-[12px] text-[#64748B] dark:text-[#94A3B8]">Audit Period:</span>
            <span className="font-mono text-[12px] font-bold text-[#0E1630] dark:text-white">
              Jul 2024 (run-2024-08-001)
            </span>
          </div>
        </div>

        {/* ── 1. Case Overview Header Card ─────────────────────────────────────── */}
        <div className="rounded-[24px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-6 sm:p-7 shadow-[0_12px_30px_-15px_rgba(60,70,160,0.08)] transition-colors duration-200">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex-1 min-w-0">
              {/* Badges Row */}
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="font-mono text-[13px] font-extrabold text-[#4F6EF7] dark:text-[#60A5FA] bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-800 px-3 py-1 rounded-full">
                  {caseId || "CASE-1042"}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 px-3 py-1 text-[12px] font-extrabold text-rose-600 dark:text-rose-400">
                  <ShieldAlert size={14} /> 82 / 100 HIGH RISK
                </span>

                <span className="rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-3 py-1 text-[12px] font-bold text-amber-700 dark:text-amber-400">
                  Investigation Required
                </span>
              </div>

              {/* Vendor & Details */}
              <h1 className="font-[Manrope,sans-serif] text-[24px] font-extrabold text-[#0E1630] dark:text-white tracking-tight">
                ABC Medical Supplies
              </h1>
              <p className="font-mono text-[12.5px] text-[#64748B] dark:text-[#94A3B8] mt-1">
                GSTIN: 27AABCU9603R1ZX • Registered Supplier (Maharashtra)
              </p>

              {/* Quick Info Badges */}
              <div className="flex flex-wrap items-center gap-6 mt-4 pt-4 border-t border-[#E2E8F0]/80 dark:border-[#1E293B]">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    TRANSACTION AMOUNT
                  </p>
                  <p className="font-[Manrope,sans-serif] text-[20px] font-extrabold text-[#0E1630] dark:text-white mt-0.5">
                    ₹75,000
                  </p>
                </div>

                <div className="h-8 w-px bg-[#E2E8F0] dark:bg-[#1E293B] hidden sm:block" />

                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    PRIMARY ISSUE
                  </p>
                  <p className="text-[14px] font-bold text-rose-600 dark:text-rose-400 mt-1">
                    Missing Invoice (Unlinked Bank Debit)
                  </p>
                </div>

                <div className="h-8 w-px bg-[#E2E8F0] dark:bg-[#1E293B] hidden sm:block" />

                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    DETECTED ON
                  </p>
                  <p className="text-[13.5px] font-semibold text-[#475569] dark:text-[#CBD5E1] mt-1">
                    28 Aug 2024, 13:31
                  </p>
                </div>
              </div>
            </div>

            {/* Adapt CTA */}
            <div className="shrink-0 w-full lg:w-auto">
              <Link
                href={`/cases/${caseId}/adapt`}
                className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#4F6EF7] to-[#8B5CF6] px-6 py-3.5 text-[14px] font-bold text-white shadow-[0_10px_24px_-8px_rgba(90,90,247,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-8px_rgba(90,90,247,0.65)]"
              >
                <FlaskConical size={16} />
                <span>Submit New Evidence</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* ── 2. Two Column Section: Agent Trace (Left) & Risk Ledger (Right) ──── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ── LEFT COLUMN: Agent Trace & Action Preview ────────────────────── */}
          <div className="lg:col-span-8 space-y-6">
            {/* Agent Trace Timeline */}
            <div className="rounded-[22px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-6 shadow-[0_12px_30px_-15px_rgba(60,70,160,0.08)] transition-colors duration-200">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E2E8F0]/80 dark:border-[#1E293B]">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-[#4F6EF7] dark:text-[#60A5FA]">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <h2 className="font-[Manrope,sans-serif] text-[16px] font-extrabold text-[#0E1630] dark:text-white">
                      Agent Trace Timeline
                    </h2>
                    <p className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8]">
                      Sequential evidence processing & reasoning steps
                    </p>
                  </div>
                </div>

                <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Deterministic Audit Log
                </span>
              </div>

              {/* Vertical Timeline */}
              <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-[#E2E8F0] dark:before:bg-[#1E293B]">
                {MOCK_AGENT_EVENTS.map((evt, idx) => {
                  const conf = STEP_ICONS[evt.step] || {
                    icon: Zap,
                    color: "#4F6EF7",
                    bg: "bg-blue-50 dark:bg-blue-950/60",
                  };
                  const Icon = conf.icon;
                  const isExpanded = expandedReasoning[evt.event_id];

                  return (
                    <motion.div
                      key={evt.event_id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.05 }}
                      className="relative flex items-start gap-4"
                    >
                      {/* Dot on Timeline */}
                      <div className="absolute -left-6 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white dark:border-[#111827] bg-[#4F6EF7] shadow-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      </div>

                      {/* Event Card */}
                      <div className="flex-1 rounded-[16px] border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#151B2B] p-4 hover:bg-white dark:hover:bg-[#1A2236] hover:shadow-sm transition-all">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <span className={`p-1 rounded-md ${conf.bg}`} style={{ color: conf.color }}>
                              <Icon size={14} />
                            </span>
                            <span className="font-mono text-[11px] font-bold text-[#4F6EF7] dark:text-[#60A5FA]">
                              @{evt.agent_name}
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                            {new Date(evt.timestamp).toLocaleTimeString("en-IN", {
                              hour: "2-digit",
                              minute: "2-digit",
                              second: "2-digit",
                            })}
                          </span>
                        </div>

                        <p className="text-[13.5px] font-semibold text-[#0E1630] dark:text-white leading-snug">
                          {evt.message}
                        </p>

                        {/* Reasoning Accordion */}
                        {evt.reasoning && (
                          <div className="mt-3">
                            <button
                              type="button"
                              onClick={() => toggleReasoning(evt.event_id)}
                              className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#4F6EF7] dark:text-[#60A5FA] hover:underline cursor-pointer"
                            >
                              <span>{isExpanded ? "Hide Agent Reasoning" : "View Agent Reasoning"}</span>
                              {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                            </button>

                            <AnimatePresence>
                              {isExpanded && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  className="mt-2 rounded-xl bg-white dark:bg-[#0D1220] border border-[#E2E8F0] dark:border-[#1E293B] p-3 text-[12px] text-[#475569] dark:text-[#CBD5E1] leading-relaxed"
                                >
                                  {evt.reasoning}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* AI Recommended Action Draft Card */}
            <div className="rounded-[22px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-6 shadow-[0_12px_30px_-15px_rgba(60,70,160,0.08)] transition-colors duration-200">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E2E8F0]/80 dark:border-[#1E293B]">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#4F6EF7] dark:text-[#60A5FA]">
                    <FileText size={16} />
                  </div>
                  <div>
                    <h3 className="font-[Manrope,sans-serif] text-[15px] font-extrabold text-[#0E1630] dark:text-white">
                      Action Plan: {MOCK_CASE_DETAIL.action_preview.title}
                    </h3>
                    <p className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8]">
                      Human-in-the-loop autonomous response preview
                    </p>
                  </div>
                </div>

                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                    actionStatus === "APPROVED"
                      ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                      : "bg-indigo-50 dark:bg-indigo-950/60 text-[#4F6EF7] dark:text-[#60A5FA] border border-indigo-200 dark:border-indigo-800"
                  }`}
                >
                  {actionStatus === "APPROVED" ? "APPROVED FOR DISPATCH" : "DRAFT READY"}
                </span>
              </div>

              <p className="text-[13px] text-[#475569] dark:text-[#CBD5E1] mb-4 leading-relaxed">
                {MOCK_CASE_DETAIL.action_preview.explanation}
              </p>

              {/* Draft Content Letterbox */}
              <div className="relative rounded-xl border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0D1220] p-4 font-mono text-[12px] text-[#334155] dark:text-[#CBD5E1] leading-relaxed whitespace-pre-line mb-4">
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#151B2B] px-2 py-1 text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8] hover:text-[#0E1630] dark:hover:text-white shadow-sm transition-all cursor-pointer"
                >
                  {copied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                  <span>{copied ? "Copied!" : "Copy"}</span>
                </button>
                {MOCK_CASE_DETAIL.action_preview.draft_content}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-[12px] text-[#64748B] dark:text-[#94A3B8]">
                  <Clock size={14} />
                  <span>Prepared by @ActionDraftAgent</span>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    href={`/cases/${caseId}/adapt`}
                    className="px-4 py-2.5 rounded-full border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#151B2B] text-[13px] font-bold text-[#404A63] dark:text-[#CBD5E1] hover:border-[#4F6EF7] transition-all"
                  >
                    Submit Supplier Evidence
                  </Link>

                  <button
                    type="button"
                    onClick={() => setActionStatus("APPROVED")}
                    disabled={actionStatus === "APPROVED"}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#4F6EF7] to-[#8B5CF6] px-5 py-2.5 text-[13px] font-bold text-white shadow-sm transition-all hover:opacity-95 disabled:opacity-50 cursor-pointer"
                  >
                    <Send size={14} />
                    <span>{actionStatus === "APPROVED" ? "Action Approved" : "Approve & Dispatch"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN: Risk Ledger & Vendor Profile ───────────────────── */}
          <div className="lg:col-span-4 space-y-6">
            {/* 1. RISK LEDGER CARD */}
            <div className="rounded-[22px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-6 shadow-[0_12px_30px_-15px_rgba(60,70,160,0.08)] transition-colors duration-200">
              <h3 className="font-[Manrope,sans-serif] text-[14.5px] font-extrabold uppercase tracking-tight text-[#0E1630] dark:text-white mb-4">
                RISK LEDGER
              </h3>

              <div className="space-y-3 mb-5">
                {[
                  { label: "Missing Invoice", score: "+25", desc: "No invoice found matching transaction debit" },
                  { label: "Supplier History", score: "+15", desc: "2 prior default notices under Section 143" },
                  { label: "GST Inconsistency", score: "+20", desc: "GSTR-3B return does not reflect this transaction" },
                  { label: "Amount Mismatch", score: "+22", desc: "₹75,000 debit does not reconcile with single invoice" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start justify-between gap-3 p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#151B2B] border border-[#E2E8F0]/70 dark:border-[#1E293B]"
                  >
                    <div>
                      <p className="text-[13px] font-bold text-[#0E1630] dark:text-white">{item.label}</p>
                      <p className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">{item.desc}</p>
                    </div>
                    <span className="font-mono text-[13px] font-extrabold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border border-rose-200/60 dark:border-rose-800 px-2 py-0.5 rounded-lg shrink-0">
                      {item.score}
                    </span>
                  </div>
                ))}
              </div>

              {/* Total Score Banner */}
              <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50/70 dark:bg-rose-950/40 p-4 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                    TOTAL COMPLIANCE RISK
                  </p>
                  <p className="font-[Manrope,sans-serif] text-[20px] font-extrabold text-rose-700 dark:text-rose-400">
                    HIGH RISK
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-[Manrope,sans-serif] text-[32px] font-extrabold leading-none text-rose-600 dark:text-rose-400">
                    82
                  </span>
                  <span className="font-mono text-[14px] text-rose-700 dark:text-rose-400"> / 100</span>
                </div>
              </div>
            </div>

            {/* 2. VENDOR COMPLIANCE PROFILE */}
            <div className="rounded-[22px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-6 shadow-[0_12px_30px_-15px_rgba(60,70,160,0.08)] transition-colors duration-200">
              <h3 className="font-[Manrope,sans-serif] text-[14.5px] font-extrabold uppercase tracking-tight text-[#0E1630] dark:text-white mb-4">
                VENDOR COMPLIANCE PROFILE
              </h3>

              <div className="space-y-3 text-[12.5px]">
                <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0]/70 dark:border-[#1E293B]">
                  <span className="text-[#64748B] dark:text-[#94A3B8]">GST Status:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Active
                  </span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0]/70 dark:border-[#1E293B]">
                  <span className="text-[#64748B] dark:text-[#94A3B8]">Filing Track Record:</span>
                  <span className="font-bold text-amber-600 dark:text-amber-400">2 Late Filings (FY 23-24)</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0]/70 dark:border-[#1E293B]">
                  <span className="text-[#64748B] dark:text-[#94A3B8]">Section 16 Eligibility:</span>
                  <span className="font-bold text-rose-600 dark:text-rose-400">Blocked pending invoice</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#64748B] dark:text-[#94A3B8]">Potential ITC Recovery:</span>
                  <span className="font-mono font-bold text-[#0E1630] dark:text-white">₹13,500 (18% GST)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
