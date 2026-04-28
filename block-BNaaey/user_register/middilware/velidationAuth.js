export const isAuthenticated = (req, res, next) => {
  if (!req.session.userId) {
    return res.redirect("/api/auth/login");
  }
  next();
};