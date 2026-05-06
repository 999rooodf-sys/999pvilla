import { corsHeaders, ensureOrdersTable, getDb, json } from "../_shared.js";

export async function onRequest(context) {
  const method = context.request.method.toUpperCase();

  if (method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders(),
    });
  }

  if (method !== "DELETE" && method !== "POST") {
    return json({ ok: false, error: `Method ${method} not allowed` }, 405);
  }

  const db = getDb(context.env);
  if (!db) return json({ ok: false, error: "D1 binding not found" }, 500);

  try {
    await ensureOrdersTable(db);
    await db.prepare("DELETE FROM orders").run();
    return json({ ok: true, orders: [] });
  } catch (error) {
    return json({ ok: false, error: error.message || "Failed to clear orders" }, 500);
  }
}
