import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:8000";

// PUT /api/todos/[todoId]
export async function PUT(req: NextRequest, { params }: { params: Promise<{ todoId: string }> }) {
  const { todoId } = await params;
  const body = await req.json();
  const res = await fetch(`${BACKEND_URL}/todos/${todoId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  return NextResponse.json(data);
}

// DELETE /api/todos/[todoId]
export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ todoId: string }> }) {
  const { todoId } = await params;
  await fetch(`${BACKEND_URL}/todos/${todoId}`, { method: "DELETE" });
  return NextResponse.json({ ok: true });
}