import { passport } from '../config/passport.js';

export const optionalAuth = (req, res, next) => {
  passport.authenticate('jwt', { session: false }, (_error, user) => {
    if (user) req.user = user;
    next();
  })(req, res, next);
};

