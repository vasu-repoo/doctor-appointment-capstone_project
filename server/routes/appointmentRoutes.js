const express = require('express');
const {
  createAppointment,
  getMyAppointments
} = require('../controllers/appointmentController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

const router = express.Router();

router.post('/', protect, upload.single('report'), createAppointment);
router.get('/', protect, getMyAppointments);

module.exports = router;
