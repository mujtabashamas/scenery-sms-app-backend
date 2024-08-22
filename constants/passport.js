const passport = require('passport');
const passportJwt = require("../services/passport");

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((obj, done) => {
  done(null, obj);
});

passport.use("jwt", passportJwt.jwt);