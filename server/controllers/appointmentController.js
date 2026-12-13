const Appointment = require('../models/Appointment');

const createAppointment = async (req, res) => {
  const { doctorType, appointmentDate, appointmentTime, comments = '' } = req.body;
  if (!doctorType || !appointmentDate || !appointmentTime) {
    return res.status(400).json({
      message: 'Doctor type, appointment date, and appointment time are required'
    });
  }

  const date = new Date(appointmentDate);
  if (Number.isNaN(date.getTime())) {
    return res.status(400).json({ message: 'Appointment date is invalid' });
  }

  const appointment = await Appointment.create({
    userId: req.user._id,
    doctorType,
    appointmentDate: date,
    appointmentTime,
    year: date.getUTCFullYear(),
    comments,
    reportUrl: req.file ? `/uploads/${req.file.filename}` : '',
    reportName: req.file ? req.file.originalname : ''
  });

  return res.status(201).json({ appointment });
};

const getMyAppointments = async (req, res) => {
  const filter = { userId: req.user._id };
  if (req.query.year !== undefined) {
    const year = Number(req.query.year);
    if (!Number.isInteger(year)) {
      return res.status(400).json({ message: 'Year must be a valid integer' });
    }
    filter.year = year;
  }

  const appointments = await Appointment.find(filter).sort({ createdAt: -1 });
  return res.json({ appointments });
};

module.exports = { createAppointment, getMyAppointments };
