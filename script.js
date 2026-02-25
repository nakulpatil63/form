// Global state management
let registrationData = {
    studentDetails: {},
    departmentData: {}
};

// DOM Elements
const mainForm = document.getElementById('mainForm');
const departmentForm = document.getElementById('departmentForm');
const studentForm = document.getElementById('studentForm');
const backButton = document.getElementById('backButton');
const successModal = document.getElementById('successModal');
const closeModal = document.getElementById('closeModal');
const loadingSpinner = document.getElementById('loadingSpinner');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    studentForm.addEventListener('submit', handleMainFormSubmit);
    backButton.addEventListener('click', handleBackButton);
    closeModal.addEventListener('click', closeSuccessModal);
}

// Handle main form submission
function handleMainFormSubmit(e) {
    e.preventDefault();
    
    // Clear previous errors
    clearErrors();
    
    // Validate form
    if (!validateMainForm()) {
        return;
    }
    
    // Collect student data
    const formData = new FormData(studentForm);
    registrationData.studentDetails = {
        studentName: formData.get('studentName'),
        collegeName: formData.get('collegeName'),
        phoneNumber: formData.get('phoneNumber'),
        year: formData.get('year'),
        department: formData.get('department')
    };
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Show department form
    showDepartmentForm(registrationData.studentDetails.department);
}

// Validate main form
function validateMainForm() {
    let isValid = true;
    
    // Student Name
    const studentName = document.getElementById('studentName');
    if (!studentName.value.trim()) {
        showError('studentNameError', 'Student name is required');
        studentName.classList.add('error');
        isValid = false;
    }
    
    // College Name
    const collegeName = document.getElementById('collegeName');
    if (!collegeName.value.trim()) {
        showError('collegeNameError', 'College name is required');
        collegeName.classList.add('error');
        isValid = false;
    }
    
    // Phone Number
    const phoneNumber = document.getElementById('phoneNumber');
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneNumber.value.trim()) {
        showError('phoneNumberError', 'Phone number is required');
        phoneNumber.classList.add('error');
        isValid = false;
    } else if (!phoneRegex.test(phoneNumber.value)) {
        showError('phoneNumberError', 'Please enter a valid 10-digit phone number');
        phoneNumber.classList.add('error');
        isValid = false;
    }
    
    // Year
    const year = document.getElementById('year');
    if (!year.value) {
        showError('yearError', 'Please select a year');
        year.classList.add('error');
        isValid = false;
    }
    
    // Department
    const department = document.querySelector('input[name="department"]:checked');
    if (!department) {
        showError('departmentError', 'Please select a department');
        isValid = false;
    }
    
    return isValid;
}

// Show department-specific form
function showDepartmentForm(department) {
    mainForm.classList.add('fade-out');
    
    setTimeout(() => {
        mainForm.classList.remove('active', 'fade-out');
        departmentForm.classList.add('active');
        
        const formContent = generateDepartmentForm(department);
        document.getElementById('departmentFormContent').innerHTML = formContent;
        
        // Setup department form listeners
        setupDepartmentFormListeners(department);
    }, 300);
}

// Generate department-specific form HTML
function generateDepartmentForm(department) {
    const departmentTitles = {
        transportation: 'Transportation & Logistics',
        technical: 'Technical Team',
        finance: 'Finance (Budgeting)',
        backstage: 'Backstage / Escort',
        moc: 'MOC',
        stage: 'Stage & Decor',
        food: 'Food',
        media: 'Media'
    };
    
    let formHTML = `
        <h1 class="form-title">${departmentTitles[department]}</h1>
        <p class="form-subtitle">Complete your department details</p>
        <form id="deptForm">
    `;
    
    switch(department) {
        case 'transportation':
            formHTML += `
                <div class="form-section">
                    <div class="form-group">
                        <label for="vehicleType">Vehicle Type <span class="required">*</span></label>
                        <input type="text" id="vehicleType" name="vehicleType" required>
                        <span class="error-message" id="vehicleTypeError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="driverName">Driver Name <span class="required">*</span></label>
                        <input type="text" id="driverName" name="driverName" required>
                        <span class="error-message" id="driverNameError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="numberOfVehicles">Number of Vehicles <span class="required">*</span></label>
                        <input type="number" id="numberOfVehicles" name="numberOfVehicles" min="1" required>
                        <span class="error-message" id="numberOfVehiclesError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="logisticsHead">Logistics Head Name <span class="required">*</span></label>
                        <input type="text" id="logisticsHead" name="logisticsHead" required>
                        <span class="error-message" id="logisticsHeadError"></span>
                    </div>
                </div>
            `;
            break;
            
        case 'technical':
            formHTML += `
                <div class="form-section">
                    <div class="form-group">
                        <label for="teamName">Team Name <span class="required">*</span></label>
                        <input type="text" id="teamName" name="teamName" required>
                        <span class="error-message" id="teamNameError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="teamLeader">Team Leader <span class="required">*</span></label>
                        <input type="text" id="teamLeader" name="teamLeader" required>
                        <span class="error-message" id="teamLeaderError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="teamMember1">Team Member 1 <span class="required">*</span></label>
                        <input type="text" id="teamMember1" name="teamMember1" required>
                        <span class="error-message" id="teamMember1Error"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="teamMember2">Team Member 2 <span class="required">*</span></label>
                        <input type="text" id="teamMember2" name="teamMember2" required>
                        <span class="error-message" id="teamMember2Error"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="teamMember3">Team Member 3 <span class="required">*</span></label>
                        <input type="text" id="teamMember3" name="teamMember3" required>
                        <span class="error-message" id="teamMember3Error"></span>
                    </div>
                    
                    <div id="additionalMembers" class="team-members-container"></div>
                    
                    <button type="button" id="addMemberBtn" class="btn btn-secondary">+ Add Member</button>
                </div>
            `;
            break;
            
        case 'finance':
            formHTML += `
                <div class="form-section">
                    <div class="form-group">
                        <label for="financeHead">Finance Head Name <span class="required">*</span></label>
                        <input type="text" id="financeHead" name="financeHead" required>
                        <span class="error-message" id="financeHeadError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="estimatedBudget">Estimated Budget <span class="required">*</span></label>
                        <input type="number" id="estimatedBudget" name="estimatedBudget" min="0" required>
                        <span class="error-message" id="estimatedBudgetError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="sponsorshipDetails">Sponsorship Details</label>
                        <input type="text" id="sponsorshipDetails" name="sponsorshipDetails">
                    </div>
                    
                    <div class="form-group">
                        <label for="expensePlanner">Expense Planner Notes</label>
                        <textarea id="expensePlanner" name="expensePlanner"></textarea>
                    </div>
                </div>
            `;
            break;
            
        case 'backstage':
            formHTML += `
                <div class="form-section">
                    <div class="form-group">
                        <label for="teamLeader">Team Leader <span class="required">*</span></label>
                        <input type="text" id="teamLeader" name="teamLeader" required>
                        <span class="error-message" id="teamLeaderError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="numberOfVolunteers">Number of Volunteers <span class="required">*</span></label>
                        <input type="number" id="numberOfVolunteers" name="numberOfVolunteers" min="1" required>
                        <span class="error-message" id="numberOfVolunteersError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="shiftTiming">Shift Timing <span class="required">*</span></label>
                        <input type="text" id="shiftTiming" name="shiftTiming" placeholder="e.g., 9 AM - 5 PM" required>
                        <span class="error-message" id="shiftTimingError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="escortIncharge">Escort Incharge Name <span class="required">*</span></label>
                        <input type="text" id="escortIncharge" name="escortIncharge" required>
                        <span class="error-message" id="escortInchargeError"></span>
                    </div>
                </div>
            `;
            break;
            
        case 'moc':
            formHTML += `
                <div class="form-section">
                    <div class="form-group">
                        <label for="anchorName">Anchor Name <span class="required">*</span></label>
                        <input type="text" id="anchorName" name="anchorName" required>
                        <span class="error-message" id="anchorNameError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="coAnchorName">Co-Anchor Name</label>
                        <input type="text" id="coAnchorName" name="coAnchorName">
                    </div>
                    
                    <div class="form-group">
                        <label for="scriptWriter">Script Writer <span class="required">*</span></label>
                        <input type="text" id="scriptWriter" name="scriptWriter" required>
                        <span class="error-message" id="scriptWriterError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="eventFlow">Event Flow Description</label>
                        <textarea id="eventFlow" name="eventFlow"></textarea>
                    </div>
                </div>
            `;
            break;
            
        case 'stage':
            formHTML += `
                <div class="form-section">
                    <div class="form-group">
                        <label for="themeName">Theme Name <span class="required">*</span></label>
                        <input type="text" id="themeName" name="themeName" required>
                        <span class="error-message" id="themeNameError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="decorationBudget">Decoration Budget <span class="required">*</span></label>
                        <input type="number" id="decorationBudget" name="decorationBudget" min="0" required>
                        <span class="error-message" id="decorationBudgetError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="materialRequirements">Material Requirements</label>
                        <textarea id="materialRequirements" name="materialRequirements"></textarea>
                    </div>
                    
                    <div class="form-group">
                        <label for="setupTime">Setup Time Required <span class="required">*</span></label>
                        <input type="text" id="setupTime" name="setupTime" placeholder="e.g., 4 hours" required>
                        <span class="error-message" id="setupTimeError"></span>
                    </div>
                </div>
            `;
            break;
            
        case 'food':
            formHTML += `
                <div class="form-section">
                    <div class="form-group">
                        <label for="foodVendor">Food Vendor Name <span class="required">*</span></label>
                        <input type="text" id="foodVendor" name="foodVendor" required>
                        <span class="error-message" id="foodVendorError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="numberOfGuests">Number of Guests <span class="required">*</span></label>
                        <input type="number" id="numberOfGuests" name="numberOfGuests" min="1" required>
                        <span class="error-message" id="numberOfGuestsError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label>Food Options <span class="required">*</span></label>
                        <div class="radio-group">
                            <label class="radio-label">
                                <input type="radio" name="foodOptions" value="veg" required>
                                <span class="radio-custom"></span>
                                <span class="radio-text">Vegetarian</span>
                            </label>
                            <label class="radio-label">
                                <input type="radio" name="foodOptions" value="non-veg" required>
                                <span class="radio-custom"></span>
                                <span class="radio-text">Non-Vegetarian</span>
                            </label>
                            <label class="radio-label">
                                <input type="radio" name="foodOptions" value="both" required>
                                <span class="radio-custom"></span>
                                <span class="radio-text">Both</span>
                            </label>
                        </div>
                        <span class="error-message" id="foodOptionsError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="specialRequirements">Special Requirements</label>
                        <textarea id="specialRequirements" name="specialRequirements"></textarea>
                    </div>
                </div>
            `;
            break;
            
        case 'media':
            formHTML += `
                <div class="form-section">
                    <div class="form-group">
                        <label for="photographerName">Photographer Name <span class="required">*</span></label>
                        <input type="text" id="photographerName" name="photographerName" required>
                        <span class="error-message" id="photographerNameError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="videographerName">Videographer Name <span class="required">*</span></label>
                        <input type="text" id="videographerName" name="videographerName" required>
                        <span class="error-message" id="videographerNameError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="socialMediaHandler">Social Media Handler <span class="required">*</span></label>
                        <input type="text" id="socialMediaHandler" name="socialMediaHandler" required>
                        <span class="error-message" id="socialMediaHandlerError"></span>
                    </div>
                    
                    <div class="form-group">
                        <label for="equipmentRequired">Equipment Required</label>
                        <textarea id="equipmentRequired" name="equipmentRequired"></textarea>
                    </div>
                </div>
            `;
            break;
    }
    
    formHTML += `
            <button type="submit" class="btn btn-primary">Submit Registration</button>
        </form>
    `;
    
    return formHTML;
}

// Setup department form listeners
function setupDepartmentFormListeners(department) {
    const deptForm = document.getElementById('deptForm');
    deptForm.addEventListener('submit', (e) => handleDepartmentFormSubmit(e, department));
    
    // Add member button for technical department
    if (department === 'technical') {
        const addMemberBtn = document.getElementById('addMemberBtn');
        addMemberBtn.addEventListener('click', addTeamMember);
    }
}

// Add team member dynamically
let memberCount = 4;
function addTeamMember() {
    const container = document.getElementById('additionalMembers');
    const memberDiv = document.createElement('div');
    memberDiv.className = 'team-member-item';
    memberDiv.innerHTML = `
        <input type="text" name="teamMember${memberCount}" placeholder="Team Member ${memberCount}">
        <button type="button" class="btn-remove" onclick="removeTeamMember(this)">Remove</button>
    `;
    container.appendChild(memberDiv);
    memberCount++;
}

// Remove team member
function removeTeamMember(button) {
    button.parentElement.remove();
}

// Handle department form submission
function handleDepartmentFormSubmit(e, department) {
    e.preventDefault();
    
    // Clear previous errors
    clearErrors();
    
    // Validate department form
    if (!validateDepartmentForm(department)) {
        return;
    }
    
    // Collect department data
    const formData = new FormData(e.target);
    const deptData = {};
    
    for (let [key, value] of formData.entries()) {
        deptData[key] = value;
    }
    
    // Add additional team members for technical department
    if (department === 'technical') {
        const additionalMembers = [];
        const memberInputs = document.querySelectorAll('#additionalMembers input');
        memberInputs.forEach(input => {
            if (input.value.trim()) {
                additionalMembers.push(input.value.trim());
            }
        });
        if (additionalMembers.length > 0) {
            deptData.additionalMembers = additionalMembers;
        }
    }
    
    registrationData.departmentData = deptData;
    
    // Submit registration
    submitRegistration();
}

// Validate department form
function validateDepartmentForm(department) {
    const requiredFields = document.querySelectorAll('#deptForm [required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (field.type === 'radio') {
            const radioGroup = document.querySelectorAll(`input[name="${field.name}"]`);
            const isChecked = Array.from(radioGroup).some(radio => radio.checked);
            if (!isChecked) {
                showError(`${field.name}Error`, 'This field is required');
                isValid = false;
            }
        } else {
            if (!field.value.trim()) {
                showError(`${field.id}Error`, 'This field is required');
                field.classList.add('error');
                isValid = false;
            }
        }
    });
    
    return isValid;
}

// Submit registration
function submitRegistration() {
    // Show loading spinner
    loadingSpinner.classList.add('show');
    
    // Simulate API call
    setTimeout(() => {
        // Hide loading spinner
        loadingSpinner.classList.remove('show');
        
        // Log complete registration data
        console.log('=== REGISTRATION DATA ===');
        console.log(JSON.stringify(registrationData, null, 2));
        console.log('========================');
        
        // Clear localStorage
        localStorage.removeItem('eventRegistration');
        
        // Show success modal
        successModal.classList.add('show');
    }, 1500);
}

// Handle back button
function handleBackButton() {
    departmentForm.classList.add('fade-out');
    
    setTimeout(() => {
        departmentForm.classList.remove('active', 'fade-out');
        mainForm.classList.add('active');
    }, 300);
}

// Close success modal
function closeSuccessModal() {
    successModal.classList.remove('show');
    
    // Reset forms
    studentForm.reset();
    registrationData = {
        studentDetails: {},
        departmentData: {}
    };
    
    // Show main form
    departmentForm.classList.remove('active');
    mainForm.classList.add('active');
}

// Show error message
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

// Clear all errors
function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(error => error.textContent = '');
    
    const errorInputs = document.querySelectorAll('.error');
    errorInputs.forEach(input => input.classList.remove('error'));
}

// Save to localStorage
function saveToLocalStorage() {
    localStorage.setItem('eventRegistration', JSON.stringify(registrationData));
}

// Load from localStorage
function loadFromLocalStorage() {
    const saved = localStorage.getItem('eventRegistration');
    if (saved) {
        registrationData = JSON.parse(saved);
        
        // Populate form if data exists
        if (registrationData.studentDetails.studentName) {
            document.getElementById('studentName').value = registrationData.studentDetails.studentName || '';
            document.getElementById('collegeName').value = registrationData.studentDetails.collegeName || '';
            document.getElementById('phoneNumber').value = registrationData.studentDetails.phoneNumber || '';
            document.getElementById('year').value = registrationData.studentDetails.year || '';
            
            if (registrationData.studentDetails.department) {
                const deptRadio = document.querySelector(`input[name="department"][value="${registrationData.studentDetails.department}"]`);
                if (deptRadio) deptRadio.checked = true;
            }
        }
    }
}

// Make removeTeamMember globally accessible
window.removeTeamMember = removeTeamMember;
