const CONSTANTS = require('../constants');
const userModel = require('../models/user.model');
const passportJWT = require('passport-jwt');

const JWTStrategy = passportJWT.Strategy;
const ExtractJWT = passportJWT.ExtractJwt;

const jwtOptions = {
  secretOrKey: CONSTANTS.TOKEN_SECRET,
  jwtFromRequest: ExtractJWT.fromAuthHeaderAsBearerToken(),
};

const jwtStrategy = new JWTStrategy(jwtOptions, async (jwtPayload, done) => {
  try {
    let user = await userModel.findById(jwtPayload.user._id);
    if (user) {
      return done(null, user);
    } else {
      return done(null, false);
    }
  } catch (error) {
    return done(error, false);
  }
});

exports.jwtOptions = jwtOptions;
exports.jwt = jwtStrategy;