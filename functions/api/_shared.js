export function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders(),
    },
  });
}

export function getDb(env) {
  return env.DB || env.D1 || env.HOTEL_DB || env.ORDERS_DB;
}

export async function ensureOrdersTable(db) {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS orders (
        id TEXT PRIMARY KEY,
        project_name TEXT,
        guest_name TEXT,
        guest_contact TEXT,
        platform TEXT,
        room_type TEXT,
        room_no TEXT,
        check_in TEXT,
        check_out TEXT,
        nightly_rate REAL DEFAULT 0,
        deposit REAL DEFAULT 0,
        payment_status TEXT,
        order_status TEXT,
        note TEXT,
        created_by TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      )`,
    )
    .run();
  await relaxLegacyNotNullColumns(db);
  await ensureOrdersColumns(db);
  await db.prepare("CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at)").run();
  await db.prepare("CREATE INDEX IF NOT EXISTS idx_orders_check_in ON orders(check_in)").run();
  await db.prepare("CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(order_status)").run();
  await db.prepare("CREATE INDEX IF NOT EXISTS idx_orders_project ON orders(room_no)").run();
}

async function relaxLegacyNotNullColumns(db) {
  const existing = await db.prepare("PRAGMA table_info(orders)").all();
  const columns = existing.results || [];
  const needsMigration = columns.some(
    (column) => ["guest_name", "check_in", "check_out"].includes(column.name) && Number(column.notnull) === 1,
  );

  if (!needsMigration) return;

  const names = new Set(columns.map((column) => column.name));
  const select = (name, fallback = "''") => (names.has(name) ? name : `${fallback} AS ${name}`);

  await db.prepare("DROP TABLE IF EXISTS orders_nullable_migration_old").run();
  await db.prepare("ALTER TABLE orders RENAME TO orders_nullable_migration_old").run();
  await db
    .prepare(
      `CREATE TABLE orders (
        id TEXT PRIMARY KEY,
        project_name TEXT,
        guest_name TEXT,
        guest_contact TEXT,
        platform TEXT,
        room_type TEXT,
        room_no TEXT,
        check_in TEXT,
        check_out TEXT,
        nightly_rate REAL DEFAULT 0,
        deposit REAL DEFAULT 0,
        payment_status TEXT,
        order_status TEXT,
        note TEXT,
        created_by TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP
      )`,
    )
    .run();
  await db
    .prepare(
      `INSERT OR REPLACE INTO orders (
        id, project_name, guest_name, guest_contact, platform, room_type, room_no,
        check_in, check_out, nightly_rate, deposit, payment_status,
        order_status, note, created_by, created_at
      )
      SELECT
        ${select("id", "lower(hex(randomblob(16)))")},
        ${names.has("project_name") ? "project_name" : (names.has("room_no") ? "room_no AS project_name" : "'' AS project_name")},
        ${select("guest_name")},
        ${select("guest_contact")},
        ${select("platform")},
        ${select("room_type")},
        ${select("room_no")},
        ${select("check_in")},
        ${select("check_out")},
        ${select("nightly_rate", "0")},
        ${select("deposit", "0")},
        ${select("payment_status")},
        ${select("order_status")},
        ${select("note")},
        ${select("created_by")},
        ${select("created_at", "CURRENT_TIMESTAMP")}
      FROM orders_nullable_migration_old`,
    )
    .run();
  await db.prepare("DROP TABLE orders_nullable_migration_old").run();
}

async function ensureOrdersColumns(db) {
  const existing = await db.prepare("PRAGMA table_info(orders)").all();
  const columns = new Set((existing.results || []).map((column) => column.name));
  const required = [
    ["project_name", "TEXT"],
    ["guest_name", "TEXT"],
    ["guest_contact", "TEXT"],
    ["platform", "TEXT"],
    ["room_type", "TEXT"],
    ["room_no", "TEXT"],
    ["check_in", "TEXT"],
    ["check_out", "TEXT"],
    ["nightly_rate", "REAL DEFAULT 0"],
    ["deposit", "REAL DEFAULT 0"],
    ["payment_status", "TEXT"],
    ["order_status", "TEXT"],
    ["note", "TEXT"],
    ["created_by", "TEXT"],
    ["created_at", "TEXT DEFAULT CURRENT_TIMESTAMP"],
  ];

  for (const [name, definition] of required) {
    if (!columns.has(name)) {
      await db.prepare(`ALTER TABLE orders ADD COLUMN ${name} ${definition}`).run();
    }
  }
}

export function toDbOrder(input) {
  return {
    id: clean(input.id) || crypto.randomUUID(),
    project_name: clean(input.projectName ?? input.project_name),
    guest_name: clean(input.guestName ?? input.guest_name),
    guest_contact: clean(input.guestContact ?? input.guest_contact),
    platform: clean(input.platform),
    room_type: clean(input.roomType ?? input.room_type),
    room_no: clean(input.roomNo ?? input.room_no),
    check_in: clean(input.checkIn ?? input.check_in),
    check_out: clean(input.checkOut ?? input.check_out),
    nightly_rate: numberOrZero(input.nightlyRate ?? input.nightly_rate),
    deposit: numberOrZero(input.deposit),
    payment_status: clean(input.paymentStatus ?? input.payment_status),
    order_status: clean(input.orderStatus ?? input.order_status),
    note: clean(input.note),
    created_by: clean(input.createdBy ?? input.created_by),
    created_at: clean(input.createdAt ?? input.created_at) || new Date().toISOString(),
  };
}

export function fromDbOrder(row) {
  if (!row) return null;
  return {
    id: row.id,
    projectName: row.project_name || row.room_no || "LK CRYSTAL",
    guestName: row.guest_name || "",
    guestContact: row.guest_contact || "",
    platform: row.platform || "",
    roomType: row.room_type || "",
    roomNo: row.room_no || row.project_name || "",
    checkIn: row.check_in || "",
    checkOut: row.check_out || "",
    nightlyRate: Number(row.nightly_rate || 0),
    deposit: Number(row.deposit || 0),
    paymentStatus: row.payment_status || "",
    orderStatus: row.order_status || "",
    note: row.note || "",
    createdBy: row.created_by || "",
    createdAt: row.created_at || "",
  };
}

export async function listOrders(db) {
  const result = await db.prepare("SELECT * FROM orders ORDER BY created_at DESC").all();
  return (result.results || []).map(fromDbOrder);
}

function clean(value) {
  return String(value ?? "").trim();
}

function numberOrZero(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}
