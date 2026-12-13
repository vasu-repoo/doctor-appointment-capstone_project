const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const createToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not configured');
  }
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  googleAuth: user.googleAuth,
  avatar: user.avatar,
  age: user.age,
  gender: user.gender,
  bloodGroup: user.bloodGroup,
  address: user.address
});

const signupUser = async (req, res) => {
  const { name, email, password, googleAuth = false } = req.body;
  const phone = req.body.phone || req.body.contact;
  const isGoogleAuth = googleAuth === true || googleAuth === 'true';

  if (!name || !email || !phone || (!password && !isGoogleAuth)) {
    return res.status(400).json({
      message: 'Name, email, contact, and password are required unless using Google authentication'
    });
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    return res.status(409).json({ message: 'An account with this email already exists' });
  }

  const passwordToHash = password || crypto.randomBytes(32).toString('hex');
  const hashedPassword = await bcrypt.hash(passwordToHash, 10);
  const user = await User.create({
    name,
    email: normalizedEmail,
    phone,
    password: hashedPassword,
    googleAuth: isGoogleAuth
  });

  return res.status(201).json({ user: publicUser(user), token: createToken(user._id) });
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  return res.json({ user: publicUser(user), token: createToken(user._id) });
};

const getProfile = (req, res) => res.json({ user: req.user });

const updateProfile = async (req, res) => {
  const allowedFields = ['name', 'phone', 'age', 'gender', 'bloodGroup', 'address', 'email'];
  const updates = {};
  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(req.body, field)) {
      updates[field] = field === 'email' ? req.body[field].trim().toLowerCase() : req.body[field];
    }
  }
  if (req.file) {
    updates.avatar = `/uploads/${req.file.filename}`;
  }

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true
  }).select('-password');

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  return res.json({ user });
};

module.exports = { signupUser, loginUser, getProfile, updateProfile };
