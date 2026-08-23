const User = require('../../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../../config/environment');

const register = async (userData) => {
  const existing = await User.findOne({ email: userData.email });
  if (existing) {
    throw new Error('User with this email already exists');
  }
  const hashedPassword = await bcrypt.hash(userData.password, 10);
  const user = await User.create({
    ...userData,
    password: hashedPassword,
  });
  const token = jwt.sign({ id: user._id, role: user.role }, env.jwtSecret, { expiresIn: '7d' });
  return { user: { id: user._id, name: user.name, email: user.email, role: user.role }, token };
};

const login = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error('Invalid email or password');
  }
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error('Invalid email or password');
  }
  const token = jwt.sign({ id: user._id, role: user.role }, env.jwtSecret, { expiresIn: '7d' });
  return { user: { id: user._id, name: user.name, email: user.email, role: user.role }, token };
};

module.exports = {
  register,
  login,
};
