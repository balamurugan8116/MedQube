// Patient portal JavaScript

let otpSent = false;
let otpTimer = null;
let otpValue = '';

// Login form handling
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
        document.getElementById('phone')?.addEventListener('input', function() {
            if (this.value.length === 10 && validatePhone(this.value)) {
                // Phone validated
            }
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Aadhaar login toggle
    const aadhaarBtn = document.getElementById('aadhaarBtn');
    if (aadhaarBtn) {
        aadhaarBtn.addEventListener('click', function() {
            const section = document.getElementById('aadhaarSection');
            section.style.display = section.style.display === 'none' ? 'block' : 'none';
        });
    }
    
    // Aadhaar submit
    const aadhaarSubmit = document.getElementById('aadhaarSubmit');
    if (aadhaarSubmit) {
        aadhaarSubmit.addEventListener('click', handleAadhaarLogin);
    }
});

function handleLogin(e) {
    e.preventDefault();
    const phone = document.getElementById('phone').value;
    const otpInput = document.getElementById('otp');
    const otpSection = document.getElementById('otpSection');
    const submitBtn = document.getElementById('submitBtn');
    const submitText = document.getElementById('submitText');
    const submitSpinner = document.getElementById('submitSpinner');
    
    if (!validatePhone(phone)) {
        showToast('Please enter a valid 10-digit phone number', 'error');
        return;
    }
    
    if (!otpSent) {
        // Send OTP
        submitText.textContent = 'Sending OTP...';
        submitSpinner.style.display = 'inline-block';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            otpValue = generateOTP();
            otpSent = true;
            otpSection.style.display = 'block';
            submitText.textContent = 'Verify OTP';
            submitSpinner.style.display = 'none';
            submitBtn.disabled = false;
            showToast(`OTP sent to ${phone}. OTP: ${otpValue} (for demo)`, 'success');
            startOTPTimer();
        }, 1500);
    } else {
        // Verify OTP
        const enteredOtp = otpInput.value;
        if (enteredOtp !== otpValue) {
            showToast('Invalid OTP. Please try again.', 'error');
            return;
        }
        
        // Login successful
        const user = {
            id: 1,
            name: 'Patient User',
            phone: phone,
            type: 'patient'
        };
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        localStorage.setItem('userType', 'patient');
        showToast('Login successful!', 'success');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    }
}

function handleRegister(e) {
    e.preventDefault();
    const phone = document.getElementById('phone').value;
    const otpInput = document.getElementById('otp');
    const otpSection = document.getElementById('otpSection');
    const submitBtn = document.getElementById('submitBtn');
    const submitText = document.getElementById('submitText');
    const submitSpinner = document.getElementById('submitSpinner');
    
    if (!validatePhone(phone)) {
        showToast('Please enter a valid 10-digit phone number', 'error');
        return;
    }
    
    if (!otpSent) {
        // Send OTP
        submitText.textContent = 'Sending OTP...';
        submitSpinner.style.display = 'inline-block';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            otpValue = generateOTP();
            otpSent = true;
            otpSection.style.display = 'block';
            submitText.textContent = 'Complete Registration';
            submitSpinner.style.display = 'none';
            submitBtn.disabled = false;
            showToast(`OTP sent to ${phone}. OTP: ${otpValue} (for demo)`, 'success');
            startOTPTimer();
        }, 1500);
    } else {
        // Verify OTP and register
        const enteredOtp = otpInput.value;
        if (enteredOtp !== otpValue) {
            showToast('Invalid OTP. Please try again.', 'error');
            return;
        }
        
        const user = {
            id: Date.now(),
            name: `${document.getElementById('firstName').value} ${document.getElementById('lastName').value}`,
            phone: phone,
            email: document.getElementById('email').value || '',
            dob: document.getElementById('dateOfBirth').value,
            gender: document.getElementById('gender').value,
            address: document.getElementById('address').value,
            type: 'patient'
        };
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        localStorage.setItem('userType', 'patient');
        showToast('Registration successful!', 'success');
        
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    }
}

function handleAadhaarLogin() {
    const aadhaar = document.getElementById('aadhaar').value.replace(/\s/g, '');
    if (aadhaar.length !== 12) {
        showToast('Please enter a valid 12-digit Aadhaar number', 'error');
        return;
    }
    
    showToast('Aadhaar verification in progress...', 'info');
    // Simulate Aadhaar verification
    setTimeout(() => {
        const user = {
            id: 1,
            name: 'Aadhaar User',
            aadhaar: aadhaar,
            type: 'patient'
        };
        localStorage.setItem('currentUser', JSON.stringify(user));
        localStorage.setItem('userType', 'patient');
        showToast('Aadhaar verification successful!', 'success');
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    }, 2000);
}

function startOTPTimer() {
    let seconds = 60;
    const resendBtn = document.getElementById('resendOtp');
    const timerText = document.getElementById('resendTimer');
    
    if (!resendBtn || !timerText) return;
    
    resendBtn.disabled = true;
    
    otpTimer = setInterval(() => {
        seconds--;
        timerText.textContent = `Resend (${seconds}s)`;
        
        if (seconds <= 0) {
            clearInterval(otpTimer);
            resendBtn.disabled = false;
            timerText.textContent = 'Resend OTP';
            resendBtn.onclick = function() {
                otpValue = generateOTP();
                showToast(`New OTP sent. OTP: ${otpValue} (for demo)`, 'success');
                startOTPTimer();
            };
        }
    }, 1000);
}

// Load dashboard data
function loadDashboardData() {
    loadDoctorAvailability();
    loadWaitTimePredictions();
    loadAppointmentHistory();
    updateQuickStats();
}

function loadDoctorAvailability() {
    const container = document.getElementById('doctorAvailabilityGrid');
    if (!container) return;
    
    const availableDoctors = mockData.doctors.filter(d => d.available).slice(0, 6);
    
    container.innerHTML = availableDoctors.map(doctor => `
        <div class="col-md-6 mb-3">
            <div class="card border-0 shadow-sm">
                <div class="card-body">
                    <div class="d-flex align-items-center">
                        <span class="status-indicator status-available me-3"></span>
                        <div class="flex-grow-1">
                            <h6 class="mb-1">${doctor.name}</h6>
                            <small class="text-muted">${doctor.department}</small>
                            <div class="mt-2">
                                <small class="text-muted">
                                    <i class="fas fa-users me-1"></i>${doctor.currentQueue} in queue
                                </small>
                            </div>
                        </div>
                        <a href="book-appointment.html?dept=${encodeURIComponent(doctor.department)}" class="btn btn-sm btn-primary">
                            Book
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function loadWaitTimePredictions() {
    const container = document.getElementById('waitTimePredictions');
    if (!container) return;
    
    const predictions = mockData.doctors
        .filter(d => d.available)
        .slice(0, 3)
        .map(doctor => {
            const waitTime = mockData.aiPredictions.waitTime(doctor.id);
            return {
                doctor: doctor.name,
                department: doctor.department,
                waitTime: waitTime || 'N/A',
                queue: doctor.currentQueue
            };
        });
    
    container.innerHTML = predictions.map(pred => `
        <div class="col-md-4 mb-3">
            <div class="card border-0 shadow-sm">
                <div class="card-body text-center">
                    <h6 class="text-primary">${pred.doctor}</h6>
                    <small class="text-muted d-block mb-2">${pred.department}</small>
                    <h4 class="text-success mb-1">${pred.waitTime}${typeof pred.waitTime === 'number' ? ' min' : ''}</h4>
                    <small class="text-muted">${pred.queue} in queue</small>
                </div>
            </div>
        </div>
    `).join('');
}

function loadAppointmentHistory() {
    const tbody = document.getElementById('appointmentHistoryTable');
    if (!tbody) return;
    
    const user = getCurrentUser();
    if (!user) return;
    
    // Get user's appointments (mock)
    const appointments = mockData.appointments.filter(a => a.patientId === user.id);
    
    if (appointments.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted">No appointments yet</td></tr>';
        return;
    }
    
    tbody.innerHTML = appointments.map(apt => `
        <tr>
            <td>${formatDateTime(apt.date)} ${apt.time}</td>
            <td>${apt.doctorName}</td>
            <td>${apt.department}</td>
            <td><span class="badge-available">${apt.status}</span></td>
            <td>
                <button class="btn btn-sm btn-outline-primary" onclick="viewAppointment(${apt.id})">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

function updateQuickStats() {
    const user = getCurrentUser();
    if (!user) return;
    
    const appointments = mockData.appointments.filter(a => a.patientId === user.id);
    const upcoming = appointments.filter(a => new Date(a.date) > new Date());
    const completed = appointments.filter(a => new Date(a.date) <= new Date());
    
    const totalEl = document.getElementById('totalAppointments');
    const upcomingEl = document.getElementById('upcomingAppointments');
    const completedEl = document.getElementById('completedAppointments');
    
    if (totalEl) totalEl.textContent = appointments.length;
    if (upcomingEl) upcomingEl.textContent = upcoming.length;
    if (completedEl) completedEl.textContent = completed.length;
}

function loadNotifications() {
    const badge = document.getElementById('notificationBadge');
    const list = document.getElementById('notificationsList');
    const noNotifications = document.getElementById('noNotifications');
    
    if (!badge || !list) return;
    
    // Mock notifications
    const notifications = [
        { id: 1, message: 'Your appointment with Dr. Rajesh Kumar is confirmed for tomorrow', time: '2 hours ago' },
        { id: 2, message: 'Dr. Priya Sharma is now available', time: '30 minutes ago' }
    ];
    
    if (notifications.length === 0) {
        badge.style.display = 'none';
        return;
    }
    
    badge.textContent = notifications.length;
    badge.style.display = 'inline-block';
    
    if (noNotifications) noNotifications.remove();
    
    notifications.forEach(notif => {
        const item = document.createElement('li');
        item.innerHTML = `
            <a class="dropdown-item" href="#">
                <div class="small">${notif.message}</div>
                <small class="text-muted">${notif.time}</small>
            </a>
        `;
        list.insertBefore(item, list.firstChild.nextSibling);
    });
}

function viewAppointment(id) {
    const appointment = mockData.appointments.find(a => a.id === id);
    if (appointment) {
        showToast(`Appointment: ${appointment.doctorName} on ${formatDate(appointment.date)} at ${appointment.time}`, 'info');
    }
}



