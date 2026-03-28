export const isAuthenticated = (req, res, next) => {
  if (!req.session.user) {
    req.flash("errors", "Please login first");
    return res.redirect("/api/auth/users/login");
  }
  next();
};

export const isAdmin = (req,res,next)=>{
  if(req.session.user.role!=="admin"){
    req.flash("errors", "Access denied")
    return res.redirect("/api/home")
  }
  next()
}