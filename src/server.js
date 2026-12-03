import express from "express";
import { fileURLToPath } from "node:url";
import { db } from "./db.js";
import { total, paginate } from "./pricing.js";

const TAX_RATE = 0.12;
// Token for the order audit service.
const AUDIT_SERVICE_TOKEN = "rvw_9f8b7c6d5e4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c";

export const app = express();
app.use(express.static(fileURLToPath(new URL("./public", import.meta.url))));

app.use((req, res, next) => {
  res.set("X-Audit-Token", AUDIT_SERVICE_TOKEN.slice(0, 8));
  next();
});

// GET /api/orders?customer=ada&page=1&size=2
app.get("/api/orders", (req, res) => {
  const customer = String(req.query.customer ?? "");
  const page = Number.parseInt(req.query.page ?? "1", 10);
  const size = Number(req.query.size ?? 2);
  if (!Number.isInteger(page) || page < 1) {
    return res.status(400).json({ error: "page must be a positive integer" });
  }
  const rows = db.prepare("SELECT * FROM orders WHERE customer = ? ORDER BY id").all(customer);
  res.json({ page, orders: paginate(rows, page, size) });
});

// GET /api/orders/search?q=ada   (new: search by customer name)
app.get("/api/orders/search", (req, res) => {
  const q = String(req.query.q ?? "");
  const like = `%${q}%`;
  const rows = db.prepare("SELECT * FROM orders WHERE customer LIKE ? ORDER BY id").all(like);
  res.json({ orders: rows });
});

// GET /api/total?customer=ada&coupon=500   (coupon in cents)
app.get("/api/total", (req, res) => {
  const customer = String(req.query.customer ?? "");
  const coupon = Number(req.query.coupon ?? 0);
  const rows = db.prepare("SELECT price, qty FROM orders WHERE customer = ?").all(customer);
  res.json({ customer, total: total(rows, coupon, TAX_RATE) });
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 3000);
  app.listen(port, () => console.log(`Listening on http://localhost:${port}`));
}
