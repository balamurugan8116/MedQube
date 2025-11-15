// Admin panel JavaScript

// Admin-specific functions are handled in the respective HTML files
// This file can be extended with additional admin functionality

function getSystemStats() {
    return {
        totalPatients: mockData.doctors.reduce((sum, doc) => sum + doc.currentQueue, 0),
        availableDoctors: mockData.doctors.filter(d => d.available).length,
        totalDoctors: mockData.doctors.length,
        totalAppointments: mockData.appointments.length
    };
}

function getDepartmentStats() {
    const stats = {};
    mockData.doctors.forEach(doctor => {
        if (!stats[doctor.department]) {
            stats[doctor.department] = {
                doctors: 0,
                patients: 0,
                available: 0
            };
        }
        stats[doctor.department].doctors++;
        stats[doctor.department].patients += doctor.currentQueue;
        if (doctor.available) {
            stats[doctor.department].available++;
        }
    });
    return stats;
}

function exportLogs(logType, format = 'csv') {
    let logs = [];
    if (logType === 'rfid') {
        logs = mockData.detectionLogs.rfid;
    } else if (logType === 'face') {
        logs = mockData.detectionLogs.faceDetection;
    } else if (logType === 'proximity') {
        logs = mockData.detectionLogs.proximity;
    }
    
    // Export logic would go here
    showToast(`Exporting ${logType} logs as ${format}...`, 'info');
}



