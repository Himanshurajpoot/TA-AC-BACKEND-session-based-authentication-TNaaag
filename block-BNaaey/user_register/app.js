import createError from 'http-errors';
import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import { fileURLToPath } from 'url';
import connectDB from './config/db.js';
import session from "express-session";
import MongoStore from "connect-mongo";


// import usersRouter from './routes/users.js';
import userAuth from "./routes/auth.js"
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

app.use(
  session({
    secret: "Himanshu123", // change this in production
    resave: false,
    saveUninitialized: false,

    // 🔥 store session in MongoDB
    store: MongoStore.create({
      mongoUrl: "mongodb://127.0.0.1:27017/user_register",
      collectionName: "sessions",
    }),

    cookie: {
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    },
  })
);

// app.use('/users', usersRouter);
app.use("/api/auth", userAuth)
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