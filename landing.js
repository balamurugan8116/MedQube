// Landing page specific JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadDoctorAvailability();
    
    // Update availability every 30 seconds
    setInterval(loadDoctorAvailability, 30000);
});

function loadDoctorAvailability() {
    const panel = document.getElementById('doctorAvailabilityPanel');
    if (!panel) return;
    
    // Get available doctors (limit to 6 for display)
    const availableDoctors = mockData.doctors
        .filter(d => d.available)
        .slice(0, 6);
    
    if (availableDoctors.length === 0) {
        panel.innerHTML = '<div class="col-12 text-center"><p class="text-muted">No doctors currently available</p></div>';
        return;
    }
    
    panel.innerHTML = availableDoctors.map(doctor => `
        <div class="col-md-4 col-sm-6 mb-3">
            <div class="doctor-availability-card">
                <div class="d-flex align-items-center">
                    <span class="status-indicator status-available"></span>
                    <div class="flex-grow-1">
                        <h6 class="mb-1">${doctor.name}</h6>
                        <small class="text-muted">${doctor.department}</small>
                        <div class="mt-2">
                            <small class="text-success">
                                <i class="fas fa-users me-1"></i>${doctor.currentQueue} in queue
                            </small>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}



