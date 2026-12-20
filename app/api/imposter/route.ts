import { createImposterRoom } from "@/lib/imposterStore";

export const dynamic = "force-dynamic";

/** POST /api/imposter { pid, name } -> { code, hostToken } */
export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "bad_json" }, { status: 400 });
  }
  try {
    const out = await createImposterRoom({ pid: body.pid, name: body.name });
    return out ? Response.json(out, { status: 201 }) : Response.json({ error: "invalid" }, { status: 400 });
  } catch (err) {
    console.error("[imposter] create", err);
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}
