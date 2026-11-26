import { DatabaseSync } from "node:sqlite";

// In-memory database with seed data; resets every time the server starts.
export const db = new DatabaseSync(":memory:");

db.exec(`
  CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    customer TEXT NOT NULL,
    item TEXT NOT NULL,
    price INTEGER NOT NULL,
    qty INTEGER NOT NULL
  );
`);

const seed = db.prepare("INSERT INTO orders (customer, item, price, qty) VALUES (?, ?, ?, ?)");
for (const [customer, item, price, qty] of [
  ["ada", "Keyboard", 4999, 1],
  ["ada", "Mouse", 1999, 2],
  ["grace", "Monitor", 18999, 1],
  ["grace", "Cable", 999, 3],
  ["linus", "Laptop stand", 3499, 1],
]) {
  seed.run(customer, item, price, qty);
}
