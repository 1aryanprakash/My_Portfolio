import "server-only";
import { z } from "zod";

export type ActivityFailure =
  | "missing-token"
  | "authentication"
  | "rate-limited"
  | "network"
  | "timeout"
  | "invalid-response"
  | "unavailable";

export class ActivityFetchError extends Error {
  constructor(
    public readonly reason: ActivityFailure,
    public readonly retryAt?: number,
    public readonly httpStatus?: number,
  ) {
    super(httpStatus ? `${reason} (HTTP ${httpStatus})` : reason);
  }
}

const graphErrors = z.object({
  errors: z
    .array(
      z.object({
        type: z.string().optional(),
        extensions: z.object({ code: z.string().optional() }).optional(),
      }),
    )
    .min(1),
});

function retryAt(response: Response) {
  const now = Date.now();
  const after = response.headers.get("retry-after");
  const reset = response.headers.get("x-ratelimit-reset");
  const retry =
    after === null
      ? 0
      : /^\d+$/.test(after)
        ? now + Number(after) * 1000
        : Date.parse(after);
  const resetAt =
    response.headers.get("x-ratelimit-remaining") === "0"
      ? Number(reset) * 1000
      : 0;
  return Math.min(
    now + 86_400_000,
    Math.max(now + 60_000, retry || 0, resetAt || 0),
  );
}

export async function fetchActivityGraphQL(
  endpoint: string,
  query: string,
  variables: Record<string, string | number | boolean>,
  headers: Record<string, string>,
): Promise<unknown> {
  const signal = AbortSignal.timeout(5000);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        ...headers,
      },
      body: JSON.stringify({ query, variables }),
      cache: "no-store",
      redirect: "error",
      signal,
    });

    if (
      response.status === 429 ||
      (response.status === 403 &&
        (response.headers.has("retry-after") ||
          response.headers.get("x-ratelimit-remaining") === "0" ||
          /rate limit/i.test(await response.text())))
    ) {
      throw new ActivityFetchError(
        "rate-limited",
        retryAt(response),
        response.status,
      );
    }
    if (!response.ok) {
      const reason = response.status === 401 ? "authentication" : "unavailable";
      throw new ActivityFetchError(reason, undefined, response.status);
    }

    const payload: unknown = await response.json().catch((error) => {
      if (error instanceof SyntaxError) {
        throw new ActivityFetchError(
          "invalid-response",
          undefined,
          response.status,
        );
      }
      throw error;
    });
    const errors = graphErrors.safeParse(payload);
    if (errors.success) {
      const rateLimited = errors.data.errors.some(
        ({ type, extensions }) =>
          type === "RATE_LIMITED" || extensions?.code === "RATE_LIMITED",
      );
      throw rateLimited
        ? new ActivityFetchError(
            "rate-limited",
            retryAt(response),
            response.status,
          )
        : new ActivityFetchError(
            "invalid-response",
            undefined,
            response.status,
          );
    }

    return payload;
  } catch (error) {
    if (error instanceof ActivityFetchError) throw error;
    throw new ActivityFetchError(signal.aborted ? "timeout" : "network");
  }
}
