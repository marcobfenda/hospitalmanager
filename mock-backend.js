const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 8004;

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://localhost:3003', 'http://localhost:3004', 'http://localhost:3005'],
  credentials: true
}));
app.use(express.json());

// Mock data
const today = new Date().toISOString().split('T')[0];
const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
const dayAfter = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

const mockAppointments = [
  {
    id: 1,
    patient_id: 1,
    doctor_id: 1,
    appointment_date: today,
    appointment_time: '10:00',
    status: 'scheduled',
    notes: 'Regular checkup',
    patient: {
      id: 1,
      name: 'John Doe',
      age: 35,
      gender: 'male',
      contact: '+1234567890',
      medical_history: 'Hypertension'
    },
    doctor: {
      id: 1,
      name: 'Dr. Smith',
      specialization: 'Cardiology',
      contact: '+1234567891',
      email: 'dr.smith@hospital.com'
    }
  },
  {
    id: 2,
    patient_id: 2,
    doctor_id: 2,
    appointment_date: tomorrow,
    appointment_time: '14:30',
    status: 'scheduled',
    notes: 'Follow-up appointment',
    patient: {
      id: 2,
      name: 'Jane Smith',
      age: 28,
      gender: 'female',
      contact: '+1234567892',
      medical_history: 'Diabetes'
    },
    doctor: {
      id: 2,
      name: 'Dr. Johnson',
      specialization: 'Endocrinology',
      contact: '+1234567893',
      email: 'dr.johnson@hospital.com'
    }
  },
  {
    id: 3,
    patient_id: 3,
    doctor_id: 1,
    appointment_date: dayAfter,
    appointment_time: '09:15',
    status: 'scheduled',
    notes: 'Cardiac consultation',
    patient: {
      id: 3,
      name: 'Mike Wilson',
      age: 45,
      gender: 'male',
      contact: '+1234567894',
      medical_history: 'Heart condition'
    },
    doctor: {
      id: 1,
      name: 'Dr. Smith',
      specialization: 'Cardiology',
      contact: '+1234567891',
      email: 'dr.smith@hospital.com'
    }
  }
];

const mockPatients = [
  {
    id: 1,
    name: 'John Doe',
    age: 35,
    gender: 'male',
    contact: '+1234567890',
    medical_history: 'Hypertension'
  },
  {
    id: 2,
    name: 'Jane Smith',
    age: 28,
    gender: 'female',
    contact: '+1234567892',
    medical_history: 'Diabetes'
  },
  {
    id: 3,
    name: 'Mike Wilson',
    age: 45,
    gender: 'male',
    contact: '+1234567894',
    medical_history: 'Heart condition'
  }
];

const mockDoctors = [
  {
    id: 1,
    name: 'Dr. Smith',
    specialization: 'Cardiology',
    contact: '+1234567891',
    email: 'dr.smith@hospital.com'
  },
  {
    id: 2,
    name: 'Dr. Johnson',
    specialization: 'Endocrinology',
    contact: '+1234567893',
    email: 'dr.johnson@hospital.com'
  }
];

// Routes - No authentication required for testing
app.get('/api/dashboard', (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = mockAppointments.filter(apt => apt.appointment_date === today);
  
  res.json({
    stats: {
      total_patients: mockPatients.length,
      total_doctors: mockDoctors.length,
      total_appointments: mockAppointments.length,
      today_appointments: todayAppointments.length
    },
    recent_appointments: mockAppointments.filter(apt => apt.appointment_date >= today).slice(0, 10),
    user_role: 'admin'
  });
});

app.get('/api/appointments', (req, res) => {
  res.json(mockAppointments);
});

app.post('/api/appointments', (req, res) => {
  const newAppointment = {
    id: mockAppointments.length + 1,
    ...req.body,
    patient: mockPatients.find(p => p.id === req.body.patient_id),
    doctor: mockDoctors.find(d => d.id === req.body.doctor_id)
  };
  mockAppointments.push(newAppointment);
  res.status(201).json(newAppointment);
});

app.get('/api/patients', (req, res) => {
  res.json(mockPatients);
});

app.get('/api/doctors', (req, res) => {
  res.json(mockDoctors);
});

app.post('/api/login', (req, res) => {
  res.json({
    user: {
      id: 1,
      name: 'Admin User',
      email: 'admin@hospital.com',
      role: 'admin',
      created_at: '2024-01-15T00:00:00.000000Z',
      updated_at: '2024-01-15T00:00:00.000000Z'
    },
    access_token: 'mock-token-123'
  });
});

// Mock /me endpoint to return current user data
app.get('/api/me', (req, res) => {
  res.json({
    user: {
      id: 1,
      name: 'Admin User',
      email: 'admin@hospital.com',
      role: 'admin',
      created_at: '2024-01-15T00:00:00.000000Z',
      updated_at: '2024-01-15T00:00:00.000000Z'
    }
  });
});

app.listen(PORT, () => {
  console.log(`Mock backend server running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('- GET /api/dashboard');
  console.log('- GET /api/appointments');
  console.log('- POST /api/appointments');
  console.log('- GET /api/patients');
  console.log('- GET /api/doctors');
  console.log('- POST /api/login');
});