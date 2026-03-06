const form = document.getElementById('login-form');
const successContainer = document.getElementById('success-container');

// Select all input fields
const firstName = document.getElementById('firstname');
const lastName = document.getElementById('lastname');
const email = document.getElementById('email');
const password = document.getElementById('password');
const studentId = document.getElementById('studentid');

// Event listener for form submission
form.addEventListener('submit', (e) => {
    // Prevent default submission behavior
    e.preventDefault();

    // Check validation
    const isValid = checkInputs();

    // If all fields are valid, hide form and show success message
    if (isValid) {
        form.style.display = 'none';
        successContainer.style.display = 'block';
    }
});

function checkInputs() {
    let allValid = true;

    // Validate First Name
    if (firstName.value.trim() === '') {
        setErrorFor(firstName, 'First Name cannot be blank');
        allValid = false;
    } else {
        setSuccessFor(firstName);
    }

    // Validate Last Name
    if (lastName.value.trim() === '') {
        setErrorFor(lastName, 'Last Name cannot be blank');
        allValid = false;
    } else {
        setSuccessFor(lastName);
    }

    // Validate Email
    if (email.value.trim() === '') {
        setErrorFor(email, 'Email cannot be blank');
        allValid = false;
    } else if (!isEmail(email.value.trim())) {
        setErrorFor(email, 'Not a valid email');
        allValid = false;
    } else {
        setSuccessFor(email);
    }

    // Validate Password
    if (password.value.trim() === '') {
        setErrorFor(password, 'Password cannot be blank');
        allValid = false;
    } else {
        setSuccessFor(password);
    }

    // Validate Student ID
    if (studentId.value.trim() === '') {
        setErrorFor(studentId, 'Student ID cannot be blank');
        allValid = false;
    } else {
        setSuccessFor(studentId);
    }

    return allValid;
}

// Function to display error message beneath specific field
function setErrorFor(input, message) {
    const formControl = input.parentElement;
    const small = formControl.querySelector('.error-msg');
    formControl.className = 'form-control error';
    small.innerText = message;
}

// Function to hide error message for valid fields
function setSuccessFor(input) {
    const formControl = input.parentElement;
    formControl.className = 'form-control';
}

// Simple email regex for validation
function isEmail(email) {
    return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email);
}