import jwt from "jsonwebtoken";

// 👤 USER AUTH
export const verifyToken = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.redirect("/login");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    res.locals.user = decoded;
    next();
  } catch (error) {
    res.clearCookie("token");
    return res.redirect("/login");
  }
};

// 👤 OPTIONAL USER
export const userOptional = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    res.locals.user = null;
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.locals.user = decoded;
  } catch (error) {
    res.locals.user = null;
  }

  next();
};

// 🛠️ ADMIN AUTH
export const verifyAdminToken = (req, res, next) => {
  const token = req.cookies.adminToken;

  if (!token) {
    return res.redirect("/admin/login");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded.isAdmin) {
      return res.redirect("/admin/login");
    }

    req.user = decoded;
    next();
  } catch (error) {
    res.clearCookie("adminToken");
    return res.redirect("/admin/login");
  }
};