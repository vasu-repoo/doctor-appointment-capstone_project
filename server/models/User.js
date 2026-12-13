const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    password: { type: String, required: true },
    googleAuth: { type: Boolean, default: false },
    avatar: { type: String, default: '' },
    age: { type: Number },
    gender: { type: String, default: '' },
    bloodGroup: { type: String, default: '' },
    address: { type: String, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
