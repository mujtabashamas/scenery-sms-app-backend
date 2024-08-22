const passport = require('passport');
const passportJWT = require('passport-jwt');

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((obj, done) => {
  done(null, obj);
});

passport.use("jwt", passportJWT.jwt);