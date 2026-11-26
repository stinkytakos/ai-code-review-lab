import express from "express";
import { fileURLToPath } from "node:url";
import { db } from "./db.js";
import { total, paginate } from "./pricing.js";

const TAX_RATE = 0.12;
const MAX_PAGE_SIZE = 50;

export const app = express();
app.use(express.static(fileURLToPath(new URL("./public", import.meta.url))));

function positiveInt(value, fallback) {
  const n = Number.parseInt(value ?? String(fallback), 10);
  return Number.isInteger(n) && n >= 1 ? n : null;
}

// GET /api/orders?customer=ada&page=1&size=2
app.get("/api/orders", (req, res) => {
  const customer = String(req.query.customer ?? "");
  const page = positiveInt(req.query.page, 1);
  const size = positiveInt(req.query.size, 2);
  if (page === null || size === null || size > MAX_PAGE_SIZE) {
    return res.status(400).json({ error: `page and size must be positive integers (size ≤ ${MAX_PAGE_SIZE})` });
  }
  const rows = db.prepare("SELECT * FROM orders WHERE customer = ? ORDER BY id").all(customer);
  res.json({ page, orders: paginate(rows, page, size) });
});

// GET /api/orders/search?q=ada
app.get("/api/orders/search", (req, res) => {
  const q = String(req.query.q ?? "");
  const rows = db.prepare("SELECT * FROM orders WHERE customer LIKE ? ORDER BY id").all(`%${q}%`);
  res.json({ orders: rows });
});

// GET /api/total?customer=ada&coupon=500   (coupon in cents)
app.get("/api/total", (req, res) => {
  const customer = String(req.query.customer ?? "");
  const coupon = Number.parseInt(req.query.coupon ?? "0", 10);
  if (!Number.isInteger(coupon) || coupon < 0) {
    return res.status(400).json({ error: "coupon must be a non-negative integer (cents)" });
  }
  const rows = db.prepare("SELECT price, qty FROM orders WHERE customer = ?").all(customer);
  res.json({ customer, total: total(rows, coupon, TAX_RATE) });
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 3000);
  app.listen(port, () => console.log(`Listening on http://localhost:${port}`));
}
