"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Mail,
  Eye,
  SlidersHorizontal,
  RefreshCw,
  ChevronRight,
  FolderSearch,
  FileText,
} from "lucide-react";
import { DashboardLayout } from "@/components/DashboardLayout";

interface CaseItem {
  caseId: string;
  vendor: string;
  invoiceNo: string;
  issue: string;
  amount: number;
  riskTier: "High" | "Medium" | "Low";
  riskScore: number;
  recommendedAction: string;
  actionIcon: "mail" | "eye" | "edit" | "trash" | "reverse";
  status: "Open" | "Investigating" | "Resolved";
  detectedDate: string;
}

const ALL_CASES: CaseItem[] = [
  {
    caseId: "CASE-1001",
    vendor: "Vision Infotech Pvt. Ltd.",
    invoiceNo: "INV-2458",
    issue: "Missing Invoice",
    amount: 125000,
    riskTier: "High",
    riskScore: 82,
    recommendedAction: "Request Invoice",
    actionIcon: "mail",
    status: "Open",
    detectedDate: "28 Aug 2024",
  },
  {
    caseId: "CASE-1002",
    vendor: "Kalyani Traders",
    invoiceNo: "INV-1789",
    issue: "Invoice Mismatch",
    amount: 48500,
    riskTier: "Medium",
    riskScore: 68,
    recommendedAction: "Review & Verify",
    actionIcon: "eye",
    status: "Open",
    detectedDate: "28 Aug 2024",
  },
  {
    caseId: "CASE-1003",
    vendor: "Shree Enterprises",
    invoiceNo: "INV-3345",
    issue: "GST Rate Mismatch",
    amount: 36800,
    riskTier: "Medium",
    riskScore: 54,
    recommendedAction: "Correct & File",
    actionIcon: "edit",
    status: "Open",
    detectedDate: "28 Aug 2024",
  },
  {
    caseId: "CASE-1004",
    vendor: "Metro Electricals",
    invoiceNo: "INV-5586",
    issue: "Duplicate Invoice",
    amount: 28200,
    riskTier: "Low",
    riskScore: 28,
    recommendedAction: "Mark as Duplicate",
    actionIcon: "trash",
    status: "Investigating",
    detectedDate: "28 Aug 2024",
  },
  {
    caseId: "CASE-1005",
    vendor: "Alpha Services",
    invoiceNo: "INV-8891",
    issue: "Input Tax Blocked",
    amount: 22000,
    riskTier: "Low",
    riskScore: 22,
    recommendedAction: "Reverse ITC",
    actionIcon: "reverse",
    status: "Open",
    detectedDate: "28 Aug 2024",
  },
  {
    caseId: "CASE-1006",
    vendor: "Global Supplies",
    invoiceNo: "INV-6677",
    issue: "HSN Code Mismatch",
    amount: 18000,
    riskTier: "Low",
    riskScore: 18,
    recommendedAction: "Review & Correct",
    actionIcon: "edit",
    status: "Open",
    detectedDate: "28 Aug 2024",
  },
];

export default function CasesListPage() {
  const router = useRouter();

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRisk, setSelectedRisk] = useState<"All" | "High" | "Medium" | "Low">("All");
  const [selectedStatus, setSelectedStatus] = useState<"All" | "Open" | "Investigating" | "Resolved">("All");

  // Filtered cases
  const filteredCases = useMemo(() => {
    return ALL_CASES.filter((item) => {
      // Search text match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        item.caseId.toLowerCase().includes(query) ||
        item.vendor.toLowerCase().includes(query) ||
        item.invoiceNo.toLowerCase().includes(query) ||
        item.issue.toLowerCase().includes(query);

      // Risk match
      const matchesRisk = selectedRisk === "All" || item.riskTier === selectedRisk;

      // Status match
      const matchesStatus = selectedStatus === "All" || item.status === selectedStatus;

      return matchesSearch && matchesRisk && matchesStatus;
    });
  }, [searchQuery, selectedRisk, selectedStatus]);

  return (
    <DashboardLayout
      activeNav="cases"
      headerTitle="Compliance Cases"
      headerSubtitle="Review and resolve GST discrepancies identified by Archangel."
    >
      <div className="space-y-6">
        {/* ── 1. Top Summary KPI Metrics Cards ─────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {/* 1. Open Cases */}
          <div className="rounded-[20px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-5 shadow-[0_10px_25px_-12px_rgba(60,70,160,0.06)] transition-colors duration-200">
            <div className="flex items-center justify-between text-[11.5px] font-extrabold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1.5">
              <span>OPEN CASES</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-[#4F6EF7] dark:text-[#60A5FA]">
                <FolderSearch size={14} />
              </span>
            </div>
            <p className="font-[Manrope,sans-serif] text-[28px] font-extrabold text-[#0E1630] dark:text-white">
              6
            </p>
            <p className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">Requiring compliance review</p>
          </div>

          {/* 2. High Risk */}
          <div className="rounded-[20px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-5 shadow-[0_10px_25px_-12px_rgba(60,70,160,0.06)] transition-colors duration-200">
            <div className="flex items-center justify-between text-[11.5px] font-extrabold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1.5">
              <span>HIGH RISK</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400">
                <ShieldAlert size={14} />
              </span>
            </div>
            <p className="font-[Manrope,sans-serif] text-[28px] font-extrabold text-rose-600 dark:text-rose-400">
              1
            </p>
            <p className="text-[11.5px] text-rose-600 dark:text-rose-400 font-semibold mt-0.5">Immediate action needed</p>
          </div>

          {/* 3. Medium Risk */}
          <div className="rounded-[20px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-5 shadow-[0_10px_25px_-12px_rgba(60,70,160,0.06)] transition-colors duration-200">
            <div className="flex items-center justify-between text-[11.5px] font-extrabold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1.5">
              <span>MEDIUM RISK</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                <AlertTriangle size={14} />
              </span>
            </div>
            <p className="font-[Manrope,sans-serif] text-[28px] font-extrabold text-amber-600 dark:text-amber-400">
              2
            </p>
            <p className="text-[11.5px] text-amber-700 dark:text-amber-400/90 font-medium mt-0.5">Discrepancies identified</p>
          </div>

          {/* 4. Low Risk */}
          <div className="rounded-[20px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-5 shadow-[0_10px_25px_-12px_rgba(60,70,160,0.06)] transition-colors duration-200">
            <div className="flex items-center justify-between text-[11.5px] font-extrabold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1.5">
              <span>LOW RISK</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 size={14} />
              </span>
            </div>
            <p className="font-[Manrope,sans-serif] text-[28px] font-extrabold text-emerald-600 dark:text-emerald-400">
              3
            </p>
            <p className="text-[11.5px] text-emerald-700 dark:text-emerald-400/90 font-medium mt-0.5">Minor anomalies</p>
          </div>

          {/* 5. ITC at Risk */}
          <div className="rounded-[20px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-5 shadow-[0_10px_25px_-12px_rgba(60,70,160,0.06)] col-span-2 sm:col-span-1 transition-colors duration-200">
            <div className="flex items-center justify-between text-[11.5px] font-extrabold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-1.5">
              <span>ITC AT RISK</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-[#4F6EF7] dark:text-[#60A5FA]">
                <span className="font-bold text-[13px]">₹</span>
              </span>
            </div>
            <p className="font-[Manrope,sans-serif] text-[28px] font-extrabold text-[#0E1630] dark:text-white">
              ₹3,12,500
            </p>
            <p className="text-[11.5px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">Total eligible claim exposure</p>
          </div>
        </div>

        {/* ── 2. Filters & Search Bar ─────────────────────────────────────────── */}
        <div className="rounded-[22px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-4.5 shadow-[0_10px_25px_-12px_rgba(60,70,160,0.06)] flex flex-col md:flex-row items-center justify-between gap-4 transition-colors duration-200">
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cases by ID, vendor name, invoice number, or issue..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#0D1220] text-[13.5px] text-[#0E1630] dark:text-white placeholder-[#94A3B8] focus:bg-white dark:focus:bg-[#151B2B] focus:border-[#4F6EF7] dark:focus:border-[#60A5FA] focus:outline-none transition-all"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Risk Filter */}
            <div className="flex items-center gap-1 rounded-full bg-[#F1F5F9] dark:bg-[#0D1220] p-1 text-[12px] font-semibold border border-transparent dark:border-[#1E293B]">
              {(["All", "High", "Medium", "Low"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setSelectedRisk(r)}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    selectedRisk === r
                      ? "bg-white dark:bg-[#1E2238] text-[#0E1630] dark:text-[#60A5FA] font-bold shadow-sm"
                      : "text-[#64748B] dark:text-[#94A3B8] hover:text-[#0E1630] dark:hover:text-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-1 rounded-full bg-[#F1F5F9] dark:bg-[#0D1220] p-1 text-[12px] font-semibold border border-transparent dark:border-[#1E293B]">
              {(["All", "Open", "Investigating", "Resolved"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedStatus(s)}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    selectedStatus === s
                      ? "bg-white dark:bg-[#1E2238] text-[#0E1630] dark:text-[#60A5FA] font-bold shadow-sm"
                      : "text-[#64748B] dark:text-[#94A3B8] hover:text-[#0E1630] dark:hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── 3. Cases Table List ─────────────────────────────────────────────── */}
        <div className="rounded-[22px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111827] p-6 shadow-[0_12px_30px_-15px_rgba(60,70,160,0.08)] transition-colors duration-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <h2 className="font-[Manrope,sans-serif] text-[16px] font-extrabold text-[#0E1630] dark:text-white">
                Discrepancy Cases
              </h2>
              <span className="text-[13px] text-[#64748B] dark:text-[#94A3B8]">
                ({filteredCases.length} of {ALL_CASES.length} cases)
              </span>
            </div>

            <span className="text-[12px] font-medium text-[#64748B] dark:text-[#94A3B8]">
              Click any case to inspect agent trace & resolve
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#E2E8F0] dark:border-[#1E293B] text-[11.5px] font-extrabold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  <th className="pb-3 pr-3">Case ID</th>
                  <th className="pb-3 px-3">Vendor / Invoice</th>
                  <th className="pb-3 px-3">Issue</th>
                  <th className="pb-3 px-3 text-right">Amount</th>
                  <th className="pb-3 px-3 text-center">Risk Tier</th>
                  <th className="pb-3 px-3">Recommended Action</th>
                  <th className="pb-3 px-3 text-center">Status</th>
                  <th className="pb-3 pl-2"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] dark:divide-[#1E293B]">
                {filteredCases.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-[#94A3B8]">
                      No cases match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredCases.map((item) => (
                    <tr
                      key={item.caseId}
                      onClick={() => router.push(`/cases/GST-1042`)}
                      className="group hover:bg-[#F8FAFC] dark:hover:bg-[#151B2B] transition-colors cursor-pointer"
                    >
                      {/* Case ID */}
                      <td className="py-3.5 pr-3 font-mono font-bold text-[#0E1630] dark:text-white">
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-[#4F6EF7] dark:text-[#60A5FA]">
                            <FileText size={14} />
                          </span>
                          <span>{item.caseId}</span>
                        </div>
                      </td>

                      {/* Vendor & Invoice */}
                      <td className="py-3.5 px-3">
                        <p className="font-semibold text-[#0E1630] dark:text-white group-hover:text-[#4F6EF7] dark:group-hover:text-[#60A5FA] transition-colors">
                          {item.vendor}
                        </p>
                        <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                          {item.invoiceNo} • {item.detectedDate}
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
                          {item.riskScore} {item.riskTier}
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
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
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
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
