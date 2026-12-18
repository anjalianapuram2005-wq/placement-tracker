import jwt from 'jsonwebtoken';

/**
 * Generates a signed JWT for the given user ID.
 * Never falls back to a hardcoded secret.
 */
const generateToken = (userId) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error('JWT_SECRET is not configured in environment variables.');
  }

  const expiresIn = process.env.JWT_EXPIRE || '7d';

  return jwt.sign({ id: userId }, secret, { expiresIn });
};

export default generateToken;
