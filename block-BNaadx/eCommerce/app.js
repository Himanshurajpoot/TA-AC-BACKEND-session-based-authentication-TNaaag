import createError from 'http-errors';
import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import { fileURLToPath } from 'url';
import session from 'express-session';
import flash  from "connect-flash"
import Cart from './models/AddCart.js';
import connectDB from './config/db.js';


import dashboardRouter from "./routes/dashboard.js"
import homeRouter from "./routes/home.js"
import usersRouter from './routes/userAuth.js';
import productRouter from "./routes/products.js"
import cartRouter from "./routes/addCart.js"
connectDB()

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


app.use(session({
  secret:"himanshu12",
  resave:false,
  saveUninitialized:false
}))

app.use(flash())

app.use((req,res,next)=>{
   res.locals.success = req.flash("success")
   res.locals.errors = req.flash("errors")
   next()
})

app.use((req,res,next)=>{
  res.locals.user= req.session.user||null
  next()
})

app.use(async (req, res, next) => {
  try {
    if (req.session.user) {
      const cart = await Cart.findOne({ user: req.session.user.id });
      res.locals.cartCount = cart ? cart.items.length : 0;
    } else {
      res.locals.cartCount = 0;
    }
    next();
  } catch (err) {
    console.error(err);
    res.locals.cartCount = 0;
    next();
  }
});

app.use("/api/home", homeRouter)
app.use("/api/dashboard", dashboardRouter)
app.use("/api/auth/users", usersRouter);
app.use("/api/products", productRouter)
app.use("/api/carts", cartRouter)
// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

export default app;
