document.addEventListener('DOMContentLoaded', function() {
    const signupForm = document.getElementById('signup-form');
    const nameField = document.getElementById('name-field');
    const emailField = document.getElementById('email-field');
    const passwordField = document.getElementById('password-field');
    const mobileField = document.getElementById('mobile-field');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');
    const mobileError = document.getElementById('mobile-error');

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function isValidMobile(mobile) {
        return /^[0-9]{10}$/.test(mobile);
    }

    signupForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        let hasError = false;

        nameError.textContent = '';
        emailError.textContent = '';
        passwordError.textContent = '';
        mobileError.textContent = '';

        if (nameField.value.trim() === '') {
            nameError.textContent = 'Name is required.';
            hasError = true;
        }

        if (emailField.value.trim() === '') {
            emailError.textContent = 'Email is required.';
            hasError = true;
        } else if (!isValidEmail(emailField.value.trim())) {
            emailError.textContent = 'Please enter a valid email.';
            hasError = true;
        }

        if (passwordField.value.trim() === '') {
            passwordError.textContent = 'Password is required.';
            hasError = true;
        } else if (passwordField.value.trim().length < 6) {
            passwordError.textContent = 'Password must be at least 6 characters.';
            hasError = true;
        }

        if (mobileField.value.trim() === '') {
            mobileError.textContent = 'Mobile number is required.';
            hasError = true;
        } else if (!isValidMobile(mobileField.value.trim())) {
            mobileError.textContent = 'Please enter a valid 10-digit mobile number.';
            hasError = true;
        }

        if (hasError) {
            return;
        }

        const newUser = {
            name: nameField.value.trim(),
            email: emailField.value.trim(),
            password: passwordField.value.trim(),
            mobile: mobileField.value.trim()
        };

        const users = JSON.parse(localStorage.getItem('users')) || [];

        const emailExists = users.some(user => user.email === newUser.email);
        if (emailExists) {
            emailError.textContent = 'This email is already registered.';
            return;
        }

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));

        alert('Sign up successful! You can now log in.');
        window.location.href = '/login';
    });
});