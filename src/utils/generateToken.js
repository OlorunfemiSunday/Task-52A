const jwt = require('jsonwebtoken');

function generateToken(id) {
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn });
}

module.exports = generateToken;
