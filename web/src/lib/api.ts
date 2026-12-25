export interface Failure {
  message: string;
  /** Messages by field name, straight from the API's validation. */
  fields: Record<string, string>;
}

export type Method = "POST" | "PUT" | "DELETE";

export class ApiError extends Error {
  constructor(
    path: string,
    readonly status: number,
  ) {
    super(`GET ${path} answered ${status}`);
  }
}

const address = (path: string) => `${import.meta.env.BASE_URL}api${path}`;

/** Reads from the API as the signed-in user. */
export async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(address(path));
  if (!response.ok) throw new ApiError(path, response.status);
  return response.json();
}

/** Sends a change to the API, and returns its answer or what went wrong. */
export async function send<T>(
  method: Method,
  path: string,
  body?: unknown,
): Promise<{ data: T | null; failure: Failure | null }> {
  let response: Response;
  try {
    response = await fetch(address(path), {
      method,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    return failed("The server can't be reached. Check your connection and try again.");
  }
  if (response.ok) return { data: response.status === 204 ? null : await response.json(), failure: null };

  const problem: { title?: string; errors?: Record<string, string[]> } = await response.json().catch(() => ({}));
  if (problem.errors) {
    const fields = Object.entries(problem.errors).map(([name, messages]) => [name, messages[0]]);
    return failed("Check the marked fields.", Object.fromEntries(fields));
  }
  if (response.status === 401 && !path.startsWith("/auth/")) {
    return failed("Your session has ended. Log in again to continue.");
  }
  if (response.status === 404) {
    return failed("This was already deleted. Reload the page to see what is there now.");
  }
  return failed(
    response.status < 500 && problem.title ? problem.title : "The server had a problem. Try again in a moment.",
  );
}

function failed(message: string, fields: Record<string, string> = {}) {
  return { data: null, failure: { message, fields } };
}
