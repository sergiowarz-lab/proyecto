/**
 * @file backend/models/user.js
 * Modelo de usuarios (capa de datos). Encapsula operaciones CRUD y consultas de autenticación sobre la tabla `users`.
 * Función en el proyecto: centraliza el acceso a BD (MySQL) para que controllers/services no escriban SQL directo.
 */

const db = require("../config/config");
const bcrypt = require("bcryptjs");

const User = {};

/** Lista usuarios (sin password). */
User.findAll = (result) => {
  const sql =
    "SELECT id, email, name, lastname, phone, image, role, created_at, updated_at FROM users";
  db.query(sql, (err, users) => {
    if (err) return result(err, null);
    result(null, users);
  });
};

/** Busca usuario por id (incluye password para procesos internos). */
User.findById = (id, result) => {
  const sql =
    "SELECT id, email, name, lastname, image, phone, role, password FROM users WHERE id = ?";
  db.query(sql, [id], (err, user) => {
    if (err) return result(err, null);
    result(null, user?.[0] || null);
  });
};

/** Busca usuario por email (incluye password para login). */
User.findByEmail = (email, result) => {
  const sql =
    "SELECT id, email, name, lastname, image, phone, role, password FROM users WHERE email = ?";
  db.query(sql, [email], (err, user) => {
    if (err) return result(err, null);
    result(null, user?.[0] || null);
  });
};

/** Crea usuario: hashea password y valida rol. */
User.create = async (user, result) => {
  const hash = await bcrypt.hash(user.password, 10);
  const validRoles = ["admin", "seller", "customer", "user"];
  const role = validRoles.includes(user.role) ? user.role : "user";

  const sql = `
    INSERT INTO users (
      name, lastname, email, password, phone, image, role, created_at, updated_at
    ) VALUES (?,?,?,?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      user.name,
      user.lastname,
      user.email,
      hash,
      user.phone,
      user.image,
      role,
      new Date(),
      new Date(),
    ],
    (err, res) => {
      if (err) return result(err, null);
      result(null, { id: res.insertId, ...user, role });
    }
  );
};

/** Actualiza usuario: arma UPDATE dinámico, hashea password si viene. */
User.update = async (user, result) => {
  const fields = [];
  const values = [];

  if (user.password) {
    const hash = await bcrypt.hash(user.password, 10);
    fields.push("password = ?");
    values.push(hash);
  }
  if (user.email) {
    fields.push("email = ?");
    values.push(user.email);
  }
  if (user.name) {
    fields.push("name = ?");
    values.push(user.name);
  }
  if (user.lastname) {
    fields.push("lastname = ?");
    values.push(user.lastname);
  }
  if (user.phone) {
    fields.push("phone = ?");
    values.push(user.phone);
  }
  if (user.image) {
    fields.push("image = ?");
    values.push(user.image);
  }
  if (user.role) {
    fields.push("role = ?");
    values.push(user.role);
  }

  fields.push("updated_at = ?");
  values.push(new Date());

  const sql = `UPDATE users SET ${fields.join(", ")} WHERE id = ?`;
  values.push(user.id);

  db.query(sql, values, (err) => {
    if (err) return result(err, null);
    result(null, { id: user.id, ...user });
  });
};

/** Elimina usuario por id. */
User.delete = (id, result) => {
  const sql = "DELETE FROM users WHERE id = ?";
  db.query(sql, [id], (err, res) => {
    if (err) return result(err, null);
    result(null, res);
  });
};

module.exports = User;

/**
 * EXPLICACIÓN (compacta)
 * - Conecta a MySQL vía `db` y expone funciones del modelo `User`.
 * - `findAll/findById/findByEmail`: consultas SELECT (email para login, id para perfil/admin).
 * - `create`: inserta usuario con password hasheada y rol validado.
 * - `update`: actualiza solo campos presentes; hashea password si se envía.
 * - `delete`: borra por id.
 */