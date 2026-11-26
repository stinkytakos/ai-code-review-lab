import express from "express";
import { fileURLToPath } from "node:url";
import { db } from "./db.js";
import { total, paginate } from "./pricing.js";

const TAX_RATE = 0.12;

export const app = express();
app.use(express.static(fileURLToPath(new URL("./public", import.meta.url))));

// GET /api/orders?customer=ada&page=1
app.get("/api/orders", (req, res) => {
  const customer = String(req.query.customer ?? "");
  const page = Number.parseInt(req.query.page ?? "1", 10);
  if (!Number.isInteger(page) || page < 1) {
    return res.status(400).json({ error: "page must be a positive integer" });
  }
  const rows = db.prepare("SELECT * FROM orders WHERE customer = ? ORDER BY id").all(customer);
  res.json({ page, orders: paginate(rows, page, 2) });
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
