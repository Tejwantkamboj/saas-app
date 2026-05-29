import { verifyAccessToken } from '../../utils/jwt.js';
import { userRepository } from '../../modules/users/repository/user.repository.js';

export const socketAuth = async (socket, next) => {
  try {
    const token = socket.handshake.auth?.token;
    if (!token) return next();
    const payload = verifyAccessToken(token);
    socket.user = await userRepository.findById(payload.sub);
    return next();
  } catch (error) {
    return next(error);
  }
};

