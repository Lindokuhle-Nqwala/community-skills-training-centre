// public/js/site.js

document.addEventListener("DOMContentLoaded", function () {

    // ── Nav hover effect ───────────────────────────────────
    const navLinks = document.querySelectorAll("nav a");
    navLinks.forEach(link => {
        link.addEventListener("mouseenter", function () { this.style.opacity = "0.7"; });
        link.addEventListener("mouseleave", function () { this.style.opacity = "1"; });
    });

    // ── Client-side form validation ────────────────────────
    const courseForm = document.getElementById("courseForm");

    if (courseForm) {
        courseForm.addEventListener("submit", function (e) {
            let valid = true;

            // Validate name
            const name = document.getElementById("name");
            const nameError = document.getElementById("nameError");
            if (!name.value.trim()) {
                name.classList.add("is-invalid");
                nameError.textContent = "Course name is required.";
                valid = false;
            } else {
                name.classList.remove("is-invalid");
                name.classList.add("is-valid");
            }

            // Validate fee
            const fee = document.getElementById("fee");
            const feeError = document.getElementById("feeError");
            if (!fee.value || isNaN(fee.value) || parseFloat(fee.value) <= 0) {
                fee.classList.add("is-invalid");
                feeError.textContent = "Fee must be a number greater than 0.";
                valid = false;
            } else {
                fee.classList.remove("is-invalid");
                fee.classList.add("is-valid");
            }

            // Validate description
            const description = document.getElementById("description");
            const descriptionError = document.getElementById("descriptionError");
            if (!description.value.trim()) {
                description.classList.add("is-invalid");
                descriptionError.textContent = "Description is required.";
                valid = false;
            } else {
                description.classList.remove("is-invalid");
                description.classList.add("is-valid");
            }

            // Block form submission if any field is invalid
            if (!valid) {
                e.preventDefault();
            }
        });
    }

});