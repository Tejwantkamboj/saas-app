import { AppError } from '../../../helpers/errors/AppError.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../../../utils/jwt.js';
import { userRepository } from '../../users/repository/user.repository.js';
import { userService } from '../../users/service/user.service.js';

export const authService = {
  register: async (payload) => {
    const user = await userService.createUser(payload);
    return { user, tokens: { access: signAccessToken(user), refresh: signRefreshToken(user) } };
  },
  login: async ({ email, password }) => {
    const user = await userRepository.findByEmail(email, true);
    if (!user || !(await user.isPasswordMatch(password))) {
      throw new AppError('Invalid email or password', 401);
    }
    user.lastLoginAt = new Date();
    await user.save();
    return { user, tokens: { access: signAccessToken(user), refresh: signRefreshToken(user) } };
  },
  refresh: async (refreshToken) => {
    const payload = verifyRefreshToken(refreshToken);
    const user = await userService.getUserById(payload.sub);
    return { access: signAccessToken(user), refresh: signRefreshToken(user) };
  },
};

