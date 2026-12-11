/**
 * Lightweight Dune Analytics client for HookSwap stats.
 */

export type DuneQueryResult<T = unknown> = {
  execution_id: string;
  state: string;
  result?: { rows: T[] };
};

export class DuneClient {
  constructor(private apiKey: string, private baseUrl = "https://api.dune.com/api/v1") {}

  async executeQuery(queryId: number, parameters?: Record<string, unknown>) {
    const res = await fetch(`${this.baseUrl}/query/${queryId}/execute`, {
      method: "POST",
      headers: {
        "X-Dune-API-Key": this.apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query_parameters: parameters ?? {} }),
    });
    if (!res.ok) throw new Error(`Dune execute failed: ${res.status}`);
    return res.json();
  }

  async getResults<T = unknown>(executionId: string): Promise<DuneQueryResult<T>> {
    const res = await fetch(`${this.baseUrl}/execution/${executionId}/results`, {
      headers: { "X-Dune-API-Key": this.apiKey },
    });
    if (!res.ok) throw new Error(`Dune results failed: ${res.status}`);
    return res.json();
  }
}
