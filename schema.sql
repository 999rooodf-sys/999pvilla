CREATE TABLE IF NOT EXISTS orders (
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
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_orders_check_in ON orders(check_in);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(order_status);
CREATE INDEX IF NOT EXISTS idx_orders_project ON orders(room_no);
