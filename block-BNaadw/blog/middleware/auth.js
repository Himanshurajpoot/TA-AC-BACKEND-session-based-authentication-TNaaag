

export const isAuthenticated = (req, res, next) => {
  if (!req.session.user) {
    req.flash("errors", "Please login first");
    return res.redirect("/api/auth/login");
  }
  next();
};