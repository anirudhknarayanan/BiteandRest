import jwt from "jsonwebtoken"


export const verifyToken = (req,res,next)=>{
  const token = req.cookies.token;

  if (!token) {
    return res.redirect("/login");
  }
   try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach user info
    next();
  } catch (error) {
    return res.redirect("/login");
  }
}
export const userOptional = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    res.locals.user = null; // not logged in
    return next();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    res.locals.user = decoded; // available in HBS
  } catch (error) {
    res.locals.user = null;
  }

  next();
};
