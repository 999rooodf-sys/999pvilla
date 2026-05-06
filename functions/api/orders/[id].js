import { corsHeaders, ensureOrdersTable, fromDbOrder, getDb, json, listOrders, toDbOrder } from "../_shared.js";

export async function onRequest(context) {
  const method = context.request.method.toUpperCase();

  if (method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: corsHeaders(),
    });
  }

  if (method === "PUT") {
    return handlePut(context);
  }

  if (method === "DELETE") {
    return handleDelete(context);
  }

  return json({ ok: false, error: `Method ${method} not allowed` }, 405);
}

async function handlePut(context) {
  const db = getDb(context.env);
  if (!db) return json({ ok: false, error: "D1 binding not found" }, 500);

  const id = context.params.id;
  let body;
  try {
    body = await context.request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON body" }, 400);
  }

  const order = toDbOrder({ ...body, id });
  if (!order.platform) {
    return json({ ok: false, error: "平台来源为必填项" }, 400);
  }

  try {
    await ensureOrdersTable(db);
    await db
      .prepare(
        `UPDATE orders
         SET project_name = ?, guest_name = ?, guest_contact = ?, platform = ?,
             room_type = ?, room_no = ?, check_in = ?, check_out = ?,
             nightly_rate = ?, deposit = ?, payment_status = ?, order_status = ?,
             note = ?, created_by = ?, created_at = ?
         WHERE id = ?`,
      )
      .bind(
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
        id,
      )
      .run();

    return json({ ok: true, order: fromDbOrder(order), orders: await listOrders(db) });
  } catch (error) {
    return json({ ok: false, error: error.message || "Failed to update order" }, 500);
  }
}

async function handleDelete(context) {
  const db = getDb(context.env);
  if (!db) return json({ ok: false, error: "D1 binding not found" }, 500);

  const id = context.params.id;
  try {
    await ensureOrdersTable(db);
    await db.prepare("DELETE FROM orders WHERE id = ?").bind(id).run();
    return json({ ok: true, id, orders: await listOrders(db) });
  } catch (error) {
    return json({ ok: false, error: error.message || "Failed to delete order" }, 500);
  }
}
