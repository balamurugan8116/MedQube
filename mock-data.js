// Mock data for Hospital Appointment System

const mockData = {
    // Doctors data
    doctors: [
        {
            id: 1,
            name: 'Dr. Rajesh Kumar',
            department: 'Cardiology',
            specialization: 'Cardiologist',
            rfidTag: 'RFID-001',
            image: 'https://via.placeholder.com/150',
            available: true,
            lastDetected: new Date(Date.now() - 5 * 60000), // 5 minutes ago
            detectionMethod: 'RFID',
            currentQueue: 3,
            avgConsultationTime: 15 // minutes
        },
        {
            id: 2,
            name: 'Dr. Priya Sharma',
            department: 'Pediatrics',
            specialization: 'Pediatrician',
            rfidTag: 'RFID-002',
            image: 'https://via.placeholder.com/150',
            available: true,
            lastDetected: new Date(Date.now() - 2 * 60000), // 2 minutes ago
            detectionMethod: 'Face Detection',
            currentQueue: 2,
            avgConsultationTime: 12
        },
        {
            id: 3,
            name: 'Dr. Amit Patel',
            department: 'Orthopedics',
            specialization: 'Orthopedic Surgeon',
            rfidTag: 'RFID-003',
            image: 'https://via.placeholder.com/150',
            available: false,
            lastDetected: new Date(Date.now() - 45 * 60000), // 45 minutes ago
            detectionMethod: 'Mobile Proximity',
            currentQueue: 5,
            avgConsultationTime: 20
        },
        {
            id: 4,
            name: 'Dr. Anjali Desai',
            department: 'Dermatology',
            specialization: 'Dermatologist',
            rfidTag: 'RFID-004',
            image: 'https://via.placeholder.com/150',
            available: true,
            lastDetected: new Date(Date.now() - 1 * 60000), // 1 minute ago
            detectionMethod: 'RFID',
            currentQueue: 1,
            avgConsultationTime: 10
        },
        {
            id: 5,
            name: 'Dr. Vikram Singh',
            department: 'Neurology',
            specialization: 'Neurologist',
            rfidTag: 'RFID-005',
            image: 'https://via.placeholder.com/150',
            available: true,
            lastDetected: new Date(Date.now() - 10 * 60000), // 10 minutes ago
            detectionMethod: 'Face Detection',
            currentQueue: 4,
            avgConsultationTime: 18
        },
        {
            id: 6,
            name: 'Dr. Meera Nair',
            department: 'Gynecology',
            specialization: 'Gynecologist',
            rfidTag: 'RFID-006',
            image: 'https://via.placeholder.com/150',
            available: false,
            lastDetected: new Date(Date.now() - 60 * 60000), // 1 hour ago
            detectionMethod: 'RFID',
            currentQueue: 6,
            avgConsultationTime: 25
        },
        {
            id: 7,
            name: 'Dr. Suresh Reddy',
            department: 'General Medicine',
            specialization: 'General Physician',
            rfidTag: 'RFID-007',
            image: 'https://via.placeholder.com/150',
            available: true,
            lastDetected: new Date(Date.now() - 3 * 60000), // 3 minutes ago
            detectionMethod: 'Mobile Proximity',
            currentQueue: 2,
            avgConsultationTime: 12
        },
        {
            id: 8,
            name: 'Dr. Kavita Joshi',
            department: 'Ophthalmology',
            specialization: 'Ophthalmologist',
            rfidTag: 'RFID-008',
            image: 'https://via.placeholder.com/150',
            available: true,
            lastDetected: new Date(Date.now() - 7 * 60000), // 7 minutes ago
            detectionMethod: 'RFID',
            currentQueue: 3,
            avgConsultationTime: 15
        },
        {
            id: 9,
            name: 'Dr. Ravi Menon',
            department: 'ENT',
            specialization: 'ENT Specialist',
            rfidTag: 'RFID-009',
            image: 'https://via.placeholder.com/150',
            available: true,
            lastDetected: new Date(Date.now() - 4 * 60000), // 4 minutes ago
            detectionMethod: 'Face Detection',
            currentQueue: 1,
            avgConsultationTime: 14
        },
        {
            id: 10,
            name: 'Dr. Sunita Rao',
            department: 'Psychiatry',
            specialization: 'Psychiatrist',
            rfidTag: 'RFID-010',
            image: 'https://via.placeholder.com/150',
            available: false,
            lastDetected: new Date(Date.now() - 30 * 60000), // 30 minutes ago
            detectionMethod: 'RFID',
            currentQueue: 4,
            avgConsultationTime: 30
        }
    ],

    // Departments
    departments: [
        'Cardiology',
        'Pediatrics',
        'Orthopedics',
        'Dermatology',
        'Neurology',
        'Gynecology',
        'General Medicine',
        'Ophthalmology',
        'ENT',
        'Psychiatry'
    ],

    // Appointments
    appointments: [
        {
            id: 1,
            patientId: 1,
            patientName: 'Rahul Verma',
            doctorId: 1,
            doctorName: 'Dr. Rajesh Kumar',
            department: 'Cardiology',
            date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
            time: '10:00',
            status: 'confirmed',
            waitTime: 15,
            queuePosition: 1
        },
        {
            id: 2,
            patientId: 2,
            patientName: 'Sneha Patel',
            doctorId: 2,
            doctorName: 'Dr. Priya Sharma',
            department: 'Pediatrics',
            date: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // 1 day from now
            time: '14:30',
            status: 'confirmed',
            waitTime: 12,
            queuePosition: 2
        }
    ],

    // Detection logs
    detectionLogs: {
        rfid: [
            {
                id: 1,
                doctorId: 1,
                doctorName: 'Dr. Rajesh Kumar',
                timestamp: new Date(Date.now() - 5 * 60000),
                status: 'detected',
                location: 'Main Entrance'
            },
            {
                id: 2,
                doctorId: 3,
                doctorName: 'Dr. Amit Patel',
                timestamp: new Date(Date.now() - 45 * 60000),
                status: 'left',
                location: 'Parking Lot'
            }
        ],
        faceDetection: [
            {
                id: 1,
                doctorId: 2,
                doctorName: 'Dr. Priya Sharma',
                timestamp: new Date(Date.now() - 2 * 60000),
                status: 'detected',
                confidence: 0.95,
                location: 'Reception Area'
            },
            {
                id: 2,
                doctorId: 5,
                doctorName: 'Dr. Vikram Singh',
                timestamp: new Date(Date.now() - 10 * 60000),
                status: 'detected',
                confidence: 0.92,
                location: 'Department Floor'
            }
        ],
        proximity: [
            {
                id: 1,
                doctorId: 3,
                doctorName: 'Dr. Amit Patel',
                timestamp: new Date(Date.now() - 45 * 60000),
                status: 'disconnected',
                signalStrength: 0,
                location: 'Out of Range'
            },
            {
                id: 2,
                doctorId: 7,
                doctorName: 'Dr. Suresh Reddy',
                timestamp: new Date(Date.now() - 3 * 60000),
                status: 'connected',
                signalStrength: -45,
                location: 'Building A'
            }
        ]
    },

    // AI Predictions
    aiPredictions: {
        waitTime: function(doctorId) {
            const doctor = mockData.doctors.find(d => d.id === doctorId);
            if (!doctor || !doctor.available) return null;
            return doctor.currentQueue * doctor.avgConsultationTime;
        },
        
        bestTimeSlots: function(doctorId) {
            const slots = [];
            const now = new Date();
            const doctor = mockData.doctors.find(d => d.id === doctorId);
            
            if (!doctor || !doctor.available) {
                // Suggest next available times
                for (let i = 1; i <= 5; i++) {
                    const time = new Date(now);
                    time.setHours(9 + i * 2, 0, 0, 0);
                    if (time > now) {
                        slots.push({
                            time: time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
                            date: formatDate(time),
                            waitTime: 0,
                            available: true
                        });
                    }
                }
            } else {
                // Suggest immediate slots with wait times
                for (let i = 0; i < 3; i++) {
                    const waitMinutes = (doctor.currentQueue + i) * doctor.avgConsultationTime;
                    const time = new Date(now.getTime() + waitMinutes * 60000);
                    slots.push({
                        time: time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
                        date: 'Today',
                        waitTime: waitMinutes,
                        available: true
                    });
                }
            }
            return slots;
        },
        
        patientFlow: function() {
            // Predict next hour patient flow
            const hours = [];
            const now = new Date();
            for (let i = 0; i < 6; i++) {
                const time = new Date(now);
                time.setMinutes(time.getMinutes() + i * 10);
                hours.push({
                    time: time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
                    patients: Math.floor(Math.random() * 10) + 5
                });
            }
            return hours;
        }
    }
};

// Helper function for date formatting (used in mock-data)
function formatDate(date) {
    const d = new Date(date);
    return d.toLocaleDateString('en-IN', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

// Simulate real-time updates
function updateDoctorAvailability() {
    // Randomly update some doctors' availability
    mockData.doctors.forEach(doctor => {
        if (Math.random() > 0.7) {
            const timeAgo = Math.floor(Math.random() * 60);
            doctor.lastDetected = new Date(Date.now() - timeAgo * 60000);
            doctor.available = timeAgo < 30; // Available if detected within 30 minutes
            if (doctor.available) {
                doctor.currentQueue = Math.max(0, doctor.currentQueue + Math.floor(Math.random() * 3) - 1);
            }
        }
    });
}

// Initialize periodic updates
setInterval(updateDoctorAvailability, 30000); // Update every 30 seconds



