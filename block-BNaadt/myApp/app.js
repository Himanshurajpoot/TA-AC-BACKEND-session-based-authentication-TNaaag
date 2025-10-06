import createError from  'http-errors';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import session from 'express-session';
import flash from "connect-flash"
import dotenv from "dotenv";
import mongoose from 'mongoose';
dotenv.config();

// import mongoSanitize from 'express-mongo-sanitize';
import authRouter from './routes/auth.router.js';
import indexRouter from './routes/index.js';
import usersRouter  from './routes/users.js';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// connecting to database
 async function connectDB() {
  try {
    await mongoose.connect("mongodb://localhost/myapp");
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB', error);
  }

}
connectDB();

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
  secret: "himanshu123",
  resave: false,
  saveUninitialized:false,
}))

app.use(flash());

app.use((req,res, next)=>{
  res.locals.success = req.flash("success")
  res.locals.errors  = req.flash("errors")
  next()
})

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use("/api/auth", authRouter);


// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});

export default app;


