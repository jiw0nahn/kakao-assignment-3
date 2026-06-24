"use server";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:8000";

export async function getTodos() {
  const res = await fetch(`${BACKEND_URL}/todos`, { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch todos");
  return res.json();
}