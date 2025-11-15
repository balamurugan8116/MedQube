// Doctor portal JavaScript

// Doctor-specific functions are handled in the dashboard.html script
// This file can be extended with additional doctor portal functionality

function getDoctorAppointments(doctorId) {
    // Get appointments for a specific doctor
    return mockData.appointments.filter(apt => apt.doctorId === doctorId);
}

function updateDoctorAvailability(doctorId, available) {
    const doctor = mockData.doctors.find(d => d.id === doctorId);
    if (doctor) {
        doctor.available = available;
        doctor.lastDetected = new Date();
        doctor.detectionMethod = 'Manual Override';
    }
}

function getNextPatientInQueue(doctorId) {
    const doctor = mockData.doctors.find(d => d.id === doctorId);
    if (!doctor || doctor.currentQueue === 0) return null;
    
    return {
        position: 1,
        estimatedWait: doctor.avgConsultationTime
    };
}



