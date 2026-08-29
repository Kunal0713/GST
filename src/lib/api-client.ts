// ─── GST ARCHANGEL — API Client ───────────────────────────────────────────────
// All functions are structured for easy swap: replace the mock import with
// a real fetch() call and the rest of the app stays unchanged.

import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  UploadResponse,
  AuditSummary,
  CaseListResponse,
  CaseDetail,
  NewEvidenceRequest,
  NewEvidenceResponse,
  ApproveActionRequest,
  ApproveActionResponse,
} from "./api-types";

import { MOCK_AUDIT_SUMMARY } from "./fixtures/audit-summary";
import { MOCK_CASES, MOCK_CASE_DETAIL } from "./fixtures/cases";

// ─── Config ───────────────────────────────────────────────────────────────────

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

function buildUrl(path: string) {
  return `${API_BASE_URL}${path}`;
}

// Simulated network latency for mock responses
function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export async function login(data: LoginRequest): Promise<AuthResponse> {
  await delay(800);
  // TODO: replace with real call
  // const res = await fetch(buildUrl("/auth/login"), { method: "POST", body: JSON.stringify(data), headers: { "Content-Type": "application/json" } });
  // return res.json();
  void buildUrl; // suppress unused warning until real calls are wired
  return {
    access_token: "mock-jwt-token",
    token_type: "bearer",
    user: {
      id: "usr-001",
      name: "Priya Sharma",
      email: data.email,
      organisation: "Archangel Compliance Ltd",
    },
  };
}

export async function register(data: RegisterRequest): Promise<AuthResponse> {
  await delay(1000);
  // TODO: replace with real call
  return {
    access_token: "mock-jwt-token",
    token_type: "bearer",
    user: {
      id: "usr-002",
      name: data.name,
      email: data.email,
      organisation: data.organisation,
    },
  };
}

// ─── Upload ───────────────────────────────────────────────────────────────────

export async function uploadFiles(_files: {
  bankCsv: File | null;
  purchaseInvoices: File[];
  salesInvoices: File[];
}): Promise<UploadResponse> {
  await delay(1200);
  // TODO: replace with real multipart upload
  return {
    run_id: "run-2024-08-001",
    status: "QUEUED",
    message: "Audit run queued successfully.",
  };
}

// ─── Audit Summary ────────────────────────────────────────────────────────────

export async function getAuditSummary(_runId: string): Promise<AuditSummary> {
  await delay(600);
  // TODO: return await fetch(buildUrl(`/audit/${runId}/summary`)).then(r => r.json());
  return MOCK_AUDIT_SUMMARY;
}

// ─── Cases ────────────────────────────────────────────────────────────────────

export async function getCases(_runId: string): Promise<CaseListResponse> {
  await delay(500);
  // TODO: return await fetch(buildUrl(`/audit/${runId}/cases`)).then(r => r.json());
  return {
    cases: MOCK_CASES,
    total: MOCK_CASES.length,
  };
}

export async function getCaseDetail(_caseId: string): Promise<CaseDetail> {
  await delay(500);
  // TODO: return await fetch(buildUrl(`/cases/${caseId}`)).then(r => r.json());
  return MOCK_CASE_DETAIL;
}

// ─── New Evidence ─────────────────────────────────────────────────────────────

export async function submitNewEvidence(
  data: NewEvidenceRequest
): Promise<NewEvidenceResponse> {
  await delay(2200); // simulate AI re-evaluation time
  void data;
  // TODO: return await fetch(buildUrl(`/cases/${data.case_id}/adapt`), { method: "POST", body: JSON.stringify(data), ... }).then(r => r.json());
  return {
    case_id: "GST-1042",
    previous_risk_score: 82,
    previous_risk_tier: "HIGH",
    new_risk_score: 25,
    new_risk_tier: "LOW",
    new_status: "RESOLVED",
    explanation:
      "The new evidence explains the previously unmatched payment. Invoice INV-1042 was issued in two parts: INV-1042-A (₹40,000) and INV-1042-B (₹35,000), which together reconcile with the ₹75,000 bank debit of 22 Aug 2024. Both invoices carry valid GSTINs and are GST-3B compliant. The compliance risk is resolved and ITC of ₹13,500 can now be claimed.",
    new_action_preview: {
      action_type: "RECORD_AUDIT",
      title: "Record Audit Trail & Close Case",
      explanation:
        "The split invoice evidence has been validated. Recording the resolution with full audit trail.",
      draft_content:
        "Case GST-1042 — RESOLVED\n\nResolution basis: Supplier provided split invoices INV-1042-A (₹40,000) and INV-1042-B (₹35,000) totalling ₹75,000, reconciling with bank debit TXN-20240822-004.\n\nITC of ₹13,500 (18% GST) is eligible for claim under Section 16 of the CGST Act.\n\nAudit trail recorded on 28 Aug 2024.",
      status: "DRAFT",
    },
  };
}

// ─── Approve Action ───────────────────────────────────────────────────────────

export async function approveAction(
  data: ApproveActionRequest
): Promise<ApproveActionResponse> {
  await delay(700);
  // TODO: return await fetch(buildUrl(`/cases/${data.case_id}/actions/approve`), { method: "POST", ... }).then(r => r.json());
  return {
    case_id: data.case_id,
    action_type: data.action_type,
    status: "APPROVED",
    message: "Action approved and prepared for dispatch.",
  };
}
