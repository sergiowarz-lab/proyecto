/**
 * @file backend/controllers/userController.js
 * Controlador de la API de usuarios: expone endpoints para login y CRUD (listar, consultar, registrar, actualizar, eliminar).
 * Función en el proyecto: recibe req/res (Express), valida respuestas HTTP y delega la persistencia al modelo `User`.
 */

const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const keys = require("../config/keys");

module.exports = {
  /** POST /login: valida credenciales y devuelve JWT + datos del usuario. */
  login(req, res) {
    const { email, password } = req.body;

    User.findByEmail(email, async (err, myUser) => {
      if (err) {
        return res.status(501).json({
          success: false,
          message: "Error al consultar el usuario",
          error: err,
        });
      }

      if (!myUser) {
        return res.status(401).json({
          success: false,
          message: "El email no existe en la base de datos",
        });
      }

      const isPasswordValid = await bcrypt.compare(password, myUser.password);

      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: "Contraseña o correo incorrecto",
        });
      }

      const token = jwt.sign(
        { id: myUser.id, email: myUser.email, role: myUser.role },
        keys.secretOrKey,
        { expiresIn: "1h" }
      );

      return res.status(201).json({
        success: true,
        message: "Usuario autenticado",
        data: {
          id: myUser.id,
          email: myUser.email,
          name: myUser.name,
          lastname: myUser.lastname,
          image: myUser.image,
          phone: myUser.phone,
          role: myUser.role,
          session_token: `JWT ${token}`,
        },
      });
    });
  },

  /** GET /users: lista usuarios. */
  getAllUsers(req, res) {
    User.findAll((err, users) => {
      if (err) {
        return res.status(501).json({
          success: false,
          message: "Error al listar usuarios",
          error: err,
        });
      }
      return res.status(200).json({
        success: true,
        message: "Lista de usuarios",
        data: users,
      });
    });
  },

  /** GET /users/:id: consulta usuario por id. */
  getUserById(req, res) {
    const { id } = req.params;

    User.findById(id, (err, user) => {
      if (err) {
        return res.status(501).json({
          success: false,
          message: "Error al consultar el usuario",
          error: err,
        });
      }
      if (!user) {
        return res.status(404).json({
          success: false,
          message: "Usuario no encontrado",
        });
      }
      return res.status(200).json({
        success: true,
        message: "Usuario encontrado",
        data: user,
      });
    });
  },

  /** POST /users: registra usuario (asigna rol 'user' si no viene). */
  register(req, res) {
    const user = req.body;
    if (!user.role) user.role = "user";

    User.create(user, (err, data) => {
      if (err) {
        return res.status(501).json({
          success: false,
          message: "Error al crear al usuario",
          error: err,
        });
      }
      return res.status(201).json({
        success: true,
        message: "Usuario creado correctamente",
        data,
      });
    });
  },

  /** PUT /users: actualiza usuario (campos dinámicos según body). */
  getUserUpdate(req, res) {
    const user = req.body;

    User.update(user, (err, data) => {
      if (err) {
        return res.status(501).json({
          success: false,
          message: "Error al actualizar el usuario",
          error: err,
        });
      }
      return res.status(200).json({
        success: true,
        message: "Usuario actualizado",
        data,
      });
    });
  },

  /** DELETE /users/:id: elimina usuario por id. */
  getUserDelete(req, res) {
    const { id } = req.params;

    User.delete(id, (err, data) => {
      if (err) {
        return res.status(501).json({
          success: false,
          message: "Error al eliminar el usuario",
          error: err,
        });
      }
      return res.status(200).json({
        success: true,
        message: "Usuario eliminado",
        data,
      });
    });
  },
};

/**
 * EXPLICACIÓN (compacta)
 * - Imports: `User` (BD), `bcrypt` (comparar hash), `jwt` + `keys` (firmar token).
 * - `login`: busca por email, valida password, firma JWT (1h) y devuelve `session_token` + datos del usuario.
 * - `getAllUsers/getUserById`: lecturas (lista / detalle) con respuestas HTTP consistentes.
 * - `register`: crea usuario; fuerza rol por defecto si no llega.
 * - `getUserUpdate/getUserDelete`: actualiza o elimina delegando al modelo.
 */