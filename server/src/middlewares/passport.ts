import passport from 'passport';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import User from '../models/user.model';
import type { VerifiedCallback } from 'passport-jwt';

const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET || 'changeMe',
};

passport.use(
  new JwtStrategy(opts, async (jwt_payload: any, done: VerifiedCallback) => {
    try {
      const user = await User.findById(jwt_payload.id);
      if (user) {
        return done(null, user);
      } else {
        return done(null, false);
      }
    } catch (err) {
      return done(err as Error, false);
    }
  })
);

export const initializePassport = () => passport.initialize();
export const authenticateJwt = passport.authenticate('jwt', { session: false });
