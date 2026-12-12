const prisma = require('../../shared/config/prisma');
const AppError = require('../../shared/utils/AppError');

/**
 * Register a new user account.
 * TODO(auth): Hash password with bcrypt, insert via prisma.user.create, handle P2002 -> 409 USERNAME_TAKEN.
 */
async function register(_input) {
  throw new AppError(501, 'NOT_IMPLEMENTED', 'Auth register is not implemented yet');
}

/**
 * Verify credentials and issue a 15-minute access token.
 * TODO(auth): Look up user by username, compare password hash, sign JWT.
 */
async function login(_input) {
  throw new AppError(501, 'NOT_IMPLEMENTED', 'Auth login is not implemented yet');
}

/**
 * Fetch public profile fields for the authenticated user.
 */
async function getCurrentUser(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      fullName: true,
      username: true,
      createdAt: true,
    },
  });

  if (!user) {
    throw new AppError(404, 'NOT_FOUND', 'User not found');
  }

  return user;
}

module.exports = {
  register,
  login,
  getCurrentUser,
};
