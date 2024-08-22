const passport = require('passport');
const APIError = require('../utils/APIError');
const bluebird = require('bluebird');

const handleJWT = (req, res, next) => async (err, user, info) => {
  const error = err || info;
  const logIn = bluebird.promisify(req.logIn);
  const apiError = new APIError({
    message: error ? error.message : 'Unauthorized',
    status: 401,
    stack: error ? error.stack : undefined,
  });

  try {
    if (error || !user) {
      return res.status(401).json({
        message: 'Unauthorized',
        result: null,
      });
    };

    await logIn(user, {
      session: false,
    });

    if (user.isBlocked) {
      return res.status(401).json({
        message: 'Unauthorized',
        result: null,
      });
    }

    if (user.role !== "admin") {
      return res.status(401).json({
        message: 'Unauthorized',
        result: null,
      });
    }

    req.user = user;
    req.token = req.headers.authorization.split(' ')[1];
    return next();
  } catch (e) {
    // return next(apiError);
    return res.status(401).json({
      message: 'Unauthorized',
      result: null,
    });
  }
}

const authorize = (req, res, next) =>
  passport.authenticate('jwt', { session: false }, handleJWT(req, res, next))(
    req,
    res,
    next
  );

module.exports = authorize;