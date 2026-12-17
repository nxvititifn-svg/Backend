const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "dev_fallback_jwt_secret";
const ADMIN_EMAIL = "ditomerebashvili2207@gmail.com";

/**
 * ამოწმებს Authorization: Bearer <token> ჰედერს და req.user-ში ინახავს დეკოდირებულ მომხმარებელს.
 */
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "ავტორიზაცია საჭიროა: ტოკენი არ არის მოწოდებული",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.email?.toLowerCase() === ADMIN_EMAIL) {
      decoded.rank = "admin";
    }
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "არასწორი ან ვადაგასული ტოკენი",
    });
  }
}

function adminOnly(req, res, next) {
  if (!req.user || req.user.rank !== "admin") {
    return res.status(403).json({
      success: false,
      message: "წვდომა აკრძალულია: საჭიროა ადმინისტრატორის უფლებები",
    });
  }
  next();
}

module.exports = authMiddleware;
module.exports.adminOnly = adminOnly;
module.exports.ADMIN_EMAIL = ADMIN_EMAIL;
