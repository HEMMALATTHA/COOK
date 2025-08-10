document.addEventListener('DOMContentLoaded', function() {
    const enrollForm = document.getElementById('enroll-form');
    const nameField = document.getElementById('name-field');
    const emailField = document.getElementById('email-field');
    const mobileField = document.getElementById('mobile-field');
    const couponField = document.getElementById('coupon-code');
    const gstinCheckbox = document.getElementById('gstin-checkbox');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const mobileError = document.getElementById('mobile-error');

    function showError(element, message) {
        element.textContent = message;
        element.style.display = 'block';
    }

    function clearErrors() {
        nameError.textContent = '';
        emailError.textContent = '';
        mobileError.textContent = '';
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function isValidMobile(mobile) {
        return /^[0-9]{10}$/.test(mobile);
    }

    enrollForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        clearErrors();
        let hasError = false;

        if (nameField.value.trim() === '') {
            showError(nameError, 'Name is required.');
            hasError = true;
        }

        if (emailField.value.trim() === '') {
            showError(emailError, 'Email is required.');
            hasError = true;
        } else if (!isValidEmail(emailField.value.trim())) {
            showError(emailError, 'Please enter a valid email.');
            hasError = true;
        }

        if (mobileField.value.trim() === '') {
            showError(mobileError, 'Mobile number is required.');
            hasError = true;
        } else if (!isValidMobile(mobileField.value.trim())) {
            showError(mobileError, 'Please enter a valid 10-digit mobile number.');
            hasError = true;
        }

        // Add validation for GSTIN if the checkbox is checked
        if (gstinCheckbox.checked) {
            // Placeholder for GSTIN validation logic
            // You would add a new input field for GSTIN and validate it here
            // e.g., if (gstinField.value.trim() === '') { ... }
        }

        // Coupon code validation (optional but good practice)
        if (couponField.value.trim() !== '') {
            // Placeholder for coupon code validation logic
            // You would likely make an API call to check if the coupon is valid.
            // For this example, we'll assume it's valid if not empty.
        }

        if (hasError) {
            return;
        }

        // If all validations pass, proceed to a success page
        alert('Payment successful!');
        window.location.href = '/success'; // Or use a Flask route like `{{ url_for('success_page') }}`
    });
});