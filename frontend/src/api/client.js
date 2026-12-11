// All fetch calls live here. Components call the functions in src/api instead of writing URLs.

// Error thrown by every function in src/api. `fields` maps a form field name to its
// message, so the form can show backend validation errors next to the right input.
export class ApiError extends Error {
  constructor(status, code, { message = code, errors = [] } = {}) {
    super(message);
    this.status = status;
    this.code = code;
    this.fields = Object.fromEntries(errors.map(({ field, message }) => [field, message]));
  }
}

// `path` starts after /api. The Vite proxy forwards /api to the backend.
// TODO: send the access token once the login task is done.
export async function request(method, path, body) {
  const response = await fetch(`/api${path}`, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body && JSON.stringify(body),
  });
  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (!response.ok) throw new ApiError(response.status, data?.code ?? 'SERVER_ERROR', data ?? {});
  return data;
}
