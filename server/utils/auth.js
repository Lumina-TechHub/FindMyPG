
const jwt = require('jsonwebtoken');

const setAuthCookie = (res, userId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
  const isProd = process.env.COOKIE_SECURE === 'true';
  res.cookie('uid', token, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
};

const clearAuthCookie = (res) => {
  const isProd = process.env.COOKIE_SECURE === 'true';
  res.clearCookie('uid', { httpOnly: true, secure: isProd, sameSite: isProd ? 'none' : 'lax' });
};

module.exports = { setAuthCookie, clearAuthCookie };
