export type ApiSuccess<T> = { ok: true; requestId: string; data: T };

export type ApiFailure = {
  ok: false;
  requestId: string;
  error: { code: string; message: string };
};

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export function requestId() {
  return crypto.randomUUID();
}

export function jsonSuccess<T>(data: T, status = 200, id = requestId()) {
  return Response.json({ ok: true, requestId: id, data } satisfies ApiSuccess<T>, { status });
}

export function jsonFailure(code: string, message: string, status = 400, id = requestId()) {
  return Response.json({ ok: false, requestId: id, error: { code, message } } satisfies ApiFailure, {
    status,
  });
}
