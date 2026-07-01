// ======================================
// EduSpark Academy - JavaScript
// Form Validation
// ======================================

// Registration Form Validation

const registrationForm = document.getElementById("registrationForm");

if (registrationForm) {

    registrationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let course = document.getElementById("course").value;
        let address = document.getElementById("address").value.trim();

        if (name === "") {
            alert("Please enter your name.");
            return;
        }

        if (email === "") {
            alert("Please enter your email.");
            return;
        }

        if (phone.length !== 10 || isNaN(phone)) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        if (course === "") {
            alert("Please select a course.");
            return;
        }

        if (address === "") {
            alert("Please enter your address.");
            return;
        }

        alert("Registration Successful!");

        registrationForm.reset();

    });

}

// ======================================
// Contact Form Validation
// ======================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let name = document.getElementById("contactName").value.trim();
        let email = document.getElementById("contactEmail").value.trim();
        let phone = document.getElementById("contactPhone").value.trim();
        let message = document.getElementById("message").value.trim();

        if (name === "") {
            alert("Please enter your name.");
            return;
        }

        if (email === "") {
            alert("Please enter your email.");
            return;
        }

        if (phone.length !== 10 || isNaN(phone)) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        if (message === "") {
            alert("Please enter your message.");
            return;
        }

        alert("Message Sent Successfully!");

        contactForm.reset();

    });

}

// ======================================
// Welcome Message
// ======================================

window.onload = function () {

    console.log("Welcome to EduSpark Academy Website!");

};