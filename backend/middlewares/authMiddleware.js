/**
 * @file backend/middlewares/authMiddleware.js
 * Middleware de autenticación y autorización.
 * - verifyToken: valida JWT (Bearer) y guarda el payload en `req.user`.
 * - authorizeRoles: restringe acceso por roles usando `req.user.role`.
 * Función en el proyecto: proteger rutas (JWT) y controlar permisos (roles) antes de ejecutar controllers.
 */

const jwt = require("jsonwebtoken");
const keys = require("../config/keys");

/** Verifica token Bearer: Authorization: Bearer <token> */
function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) {
    return res.status(403).json({ success: false, message: "No se proporcionó un token" });
  }

  const token = authHeader.split(" ")[1];
  if (!token) {
    return res.status(403).json({ success: false, message: "Formato de token inválido" });
  }

  jwt.verify(token, keys.secretOrKey, (err, decoded) => {
    if (err) {
      return res.status(401).json({
        success: false,
        message: "Token inválido o expirado",
        error: err,
      });
    }
    req.user = decoded; // { id, email, role, ... }
    next();
  });
}

/** Autoriza si el rol del token está incluido en `roles` */
function authorizeRoles(roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Acceso denegado: se requiere rol ${roles.join(" o ")}`,
      });
    }
    next();
  };
}

module.exports = { verifyToken, authorizeRoles };

/**
 * EXPLICACIÓN (compacta)
 * - Imports: `jwt` (verificar token) y `keys.secretOrKey` (clave de firma).
 * - `verifyToken`: extrae Bearer, valida JWT, asigna `req.user`, permite continuar.
 * - `authorizeRoles`: middleware configurable; bloquea si el rol no cumple.
 */