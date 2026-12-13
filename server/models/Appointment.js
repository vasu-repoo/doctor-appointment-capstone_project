const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctorType: { type: String, required: true, trim: true },
    appointmentDate: { type: Date, required: true },
    appointmentTime: { type: String, required: true, trim: true },
    year: { type: Number, required: true },
    comments: { type: String, default: '' },
    reportUrl: { type: String, default: '' },
    reportName: { type: String, default: '' },
    status: { type: String, default: 'Scheduled' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Appointment', appointmentSchema);
