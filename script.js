// Basic form validation
function validateForm(event) {
    event.preventDefault();
    const form = event.target;
    const name = form.querySelector('input[name="name"]').value.trim();
    const email = form.querySelector('input[name="email"]').value.trim();

    if (!name || !email) {
        alert("Please fill in all required fields!");
        return false;
    }

    alert("Form submitted successfully!");
    form.reset();
}