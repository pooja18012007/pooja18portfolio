document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent page refresh on form submission

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();
    const formMessage = document.getElementById('formMessage');

    if (!name || !phone || !email) {
        formMessage.style.color = 'red';
        formMessage.textContent = 'Please fill out all fields.';
        return;
    }

    // Basic email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        formMessage.style.color = 'red';
        formMessage.textContent = 'Please enter a valid email address.';
        return;
    }

    // Basic phone number validation (digits only, length 7-15)
    const phonePattern = /^\d{7,15}$/;
    if (!phonePattern.test(phone)) {
        formMessage.style.color = 'red';
        formMessage.textContent = 'Please enter a valid phone number (7-15 digits).';
        return;
    }

    formMessage.style.color = 'green';
    formMessage.textContent = `Thank you, ${name}! Your contact information has been received.`;

    // Optionally, clear the form
    this.reset();
});
