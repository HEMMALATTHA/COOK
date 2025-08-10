document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const emailField = document.getElementById('email-field');
    const passwordField = document.getElementById('password-field');

    const loginEmailError = document.getElementById('login-email-error');
    const loginPasswordError = document.getElementById('login-password-error');

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        loginEmailError.textContent = '';
        loginPasswordError.textContent = '';

        const users = JSON.parse(localStorage.getItem('users'));

        if (!users || users.length === 0) {
            alert('Please sign up first to log in.');
            window.location.href = '/signup';
            return;
        }
        
        let hasError = false;

        const email = emailField.value.trim();
        const password = passwordField.value.trim();

        if (email === '') {
            loginEmailError.textContent = 'Email is required.';
            hasError = true;
        }
        if (password === '') {
            loginPasswordError.textContent = 'Password is required.';
            hasError = true;
        }

        if (hasError) {
            return;
        }

        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            alert('Login successful! Welcome, ' + user.name + '.');
            window.location.href = '/';
        } else {
            loginPasswordError.textContent = 'Invalid email or password.';
        }
    });
});