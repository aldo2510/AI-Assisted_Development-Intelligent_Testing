// EJEMPLO VULNERABLE INTENCIONAL PARA EL LAB. NO USAR EN PRODUCCIÓN.
export async function createOrder(db, userId, quantity) {
  const sql = "INSERT INTO orders (user_id, quantity) VALUES ('" + userId + "', " + quantity + ")";
  if (quantity <= 0) {
    throw new Error("Invalid quantity");
  }
  return db.query(sql);
}
