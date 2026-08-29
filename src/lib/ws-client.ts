// ─── GST ARCHANGEL — WebSocket Client ─────────────────────────────────────────
// Provides useAgentTrace(runId) hook.
// Currently uses simulated events. Replace with real WS connection by
// uncommenting the WebSocket block and removing the simulation interval.
//
// Real endpoint: ws://<host>/ws/audit/{run_id}

import { useEffect, useRef, useState } from "react";
import type { AgentEvent } from "./api-types";
import { MOCK_AGENT_EVENTS } from "./fixtures/agent-events";

// ─── Types ────────────────────────────────────────────────────────────────────

export type AgentTraceStatus = "idle" | "connecting" | "streaming" | "complete" | "error";

export interface UseAgentTraceResult {
  events: AgentEvent[];
  status: AgentTraceStatus;
  error: string | null;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useAgentTrace(
  runId: string,
  caseId: string | null = null,
  enabled = true
): UseAgentTraceResult {
  const [events, setEvents] = useState<AgentEvent[]>([]);
  const [status, setStatus] = useState<AgentTraceStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!enabled || !runId) return;

    setEvents([]);
    setStatus("connecting");
    setError(null);

    // ── SIMULATION MODE ────────────────────────────────────────────────────
    // Filter events to the case if provided
    const filtered = caseId
      ? MOCK_AGENT_EVENTS.filter((e) => e.case_id === caseId)
      : MOCK_AGENT_EVENTS;

    let index = 0;

    const tick = () => {
      if (index === 0) setStatus("streaming");

      if (index < filtered.length) {
        const event = filtered[index];
        setEvents((prev) => [...prev, event]);
        index++;
        intervalRef.current = setTimeout(tick, 900);
      } else {
        setStatus("complete");
      }
    };

    // Small initial delay to simulate connection handshake
    intervalRef.current = setTimeout(tick, 600);

    // ── REAL WebSocket (uncomment when backend is ready) ───────────────────
    // const ws = new WebSocket(`${process.env.NEXT_PUBLIC_WS_BASE_URL}/ws/audit/${runId}`);
    // ws.onopen = () => setStatus("streaming");
    // ws.onmessage = (e) => {
    //   const event: AgentEvent = JSON.parse(e.data);
    //   if (!caseId || event.case_id === caseId) {
    //     setEvents((prev) => [...prev, event]);
    //   }
    // };
    // ws.onerror = () => { setStatus("error"); setError("WebSocket connection failed."); };
    // ws.onclose = () => setStatus("complete");
    // return () => ws.close();

    return () => {
      if (intervalRef.current) clearTimeout(intervalRef.current);
    };
  }, [runId, caseId, enabled]);

  return { events, status, error };
}
