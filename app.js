const CONSTANTS = require('./constants');
const express = require('express');
const passport = require('passport');
const mongoose = require('mongoose');
const logger = require('morgan');
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const session = require('express-session');
require("./constants/passport");

const authRoute = require('./routes/auth.route');
const smsRoute = require('./routes/sms.route');

const app = express();

mongoose.set('strictQuery', true);
mongoose
  .connect(CONSTANTS.MONGODB_URI)
  .then(
    () => {
      console.log("Mongo Connected");
      require('./services/cron.service');
    },
    (err) => {
      console.log(err);
      process.exit(1);
    });

app.use(bodyParser.json({ limit: '20mb' }));
app.use(bodyParser.urlencoded({ limit: '20mb', extended: false }));

app.use(cookieParser());
app.use(logger('dev'));
app.use(session({
  secret: CONSTANTS.TOKEN_SECRET,
  resave: false,
  saveUninitialized: true
}));

app.use(passport.initialize());
app.use(passport.session());

app.use(cors({
  credentials: true,
}));

app.use('/api/auth', authRoute);
app.use('/api/sms', smsRoute);

// Serve the static files from the React app
app.use(express.static(path.join(__dirname, "/dist")));

// Handles any requests that don't match the ones above
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname + "/dist/index.html"));
});

module.exports = app;