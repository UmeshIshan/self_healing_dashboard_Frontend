import { API_BASE_URL } from './config';
import type { RunnerExecuteRequest, RunnerExecuteResponse } from './types';

// Executes a user-entered / ad-hoc test definition (IDE-style runner).
// Backend expected:
//   POST /runner/execute  -> { runId, liveViewUrl? }
export async function executeAdhocTest(
  payload: RunnerExecuteRequest
): Promise<RunnerExecuteResponse> {
  const res = await fetch(`${API_BASE_URL}/runner/execute`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Failed to execute test (${res.status}). ${body}`);
  }

  return res.json();
}

// Optional
export async function stopRun(runId: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/runs/${runId}/stop`, {
    method: 'POST'
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Failed to stop run (${res.status}). ${body}`);
  }
}
