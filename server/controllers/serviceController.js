const Service = require('../models/Service');

const defaultServices = [
  {
    title: 'Cardiology',
    department: 'Heart Care',
    description: 'Expert diagnosis and treatment for heart and cardiovascular conditions.',
    consultationFee: 150
  },
  {
    title: 'Neurology',
    department: 'Brain and Nerves',
    description: 'Specialized care for disorders of the brain, spine, and nervous system.',
    consultationFee: 140
  },
  {
    title: 'Pediatrics',
    department: 'Child Health',
    description: 'Comprehensive healthcare for infants, children, and adolescents.',
    consultationFee: 100
  },
  {
    title: 'Orthopedics',
    department: 'Bone and Joint Care',
    description: 'Evaluation and treatment of bone, joint, and musculoskeletal conditions.',
    consultationFee: 130
  }
];

const getServices = async (_req, res) => {
  let services = await Service.find().sort({ createdAt: 1 });
  if (services.length === 0) {
    await Service.insertMany(defaultServices);
    services = await Service.find().sort({ createdAt: 1 });
  }
  return res.json({ services });
};

module.exports = { getServices };
