import { corsHeaders, ensureOrdersTable, fromDbOrder, getDb, json, listOrders, toDbOrder } from "./_shared.js";

export async function onRequest(context) {
  const method = context.request.method.toUpperCase();

  if (method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders(),
    });
  }

  if (method === "GET") {
    return handleGet(context);
  }

  if (method === "POST") {
    return handlePost(context);
  }

  return json({ ok: false, error: `Method ${method} not allowed` }, 405);
}

async function handleGet(context) {
  const db = getDb(context.env);
  if (!db) return json({ ok: false, error: "D1 binding not found", orders: [] }, 500);

  try {
    await ensureOrdersTable(db);
    return json({ ok: true, orders: await listOrders(db) });
  } catch (error) {
    return json({ ok: false, error: error.message || "Failed to load orders", orders: [] }, 500);
  }
}

async function handlePost(context) {
  const db = getDb(context.env);
  if (!db) return json({ ok: false, error: "D1 binding not found" }, 500);

  let body;
  try {
    body = await context.request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON body" }, 400);
  }

  const order = toDbOrder(body || {});
  if (!order.platform) {
    return json({ ok: false, error: "平台来源为必填项" }, 400);
  }

  try {
    await ensureOrdersTable(db);
    await db
      .prepare(
        `INSERT OR REPLACE INTO orders (
          id, project_name, guest_name, guest_contact, platform, room_type, room_no,
          check_in, check_out, nightly_rate, deposit, payment_status,
          order_status, note, created_by, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .bind(
        order.id,
        order.project_name,
        order.guest_name,
        order.guest_contact,
        order.platform,
        order.room_type,
        order.room_no,
        order.check_in,
        order.check_out,
        order.nightly_rate,
        order.deposit,
        order.payment_status,
        order.order_status,
        order.note,
        order.created_by,
        order.created_at,
      )
      .run();

    return json({ ok: true, order: fromDbOrder(order), orders: await listOrders(db) });
  } catch (error) {
    return json({ ok: false, error: error.message || "Failed to save order" }, 500);
  }
}
