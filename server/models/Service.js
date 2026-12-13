const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    consultationFee: { type: Number, required: true },
    availability: { type: String, default: 'Mon - Sat' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);
