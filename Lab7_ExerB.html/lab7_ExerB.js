// Get form elements
const form = document.getElementById("membershipForm");

const fields = [
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

// Get progress bar elements
const progressBar = document.getElementById("progressBar");
const percentage = document.getElementById("percentage");
const progressMessage = document.getElementById("progressMessage");

// Update progress when fields are filled or cleared
function updateProgress() {

    let completedFields = 0;

    // Count the fields that contain a value
    fields.forEach(function(field) {
        if (field.value.trim() !== "") {
            completedFields++;
        }
    });

    // Each completed field contributes 25%
    let progress = completedFields * 25;

    // Update progress bar and percentage text
    progressBar.style.width = progress + "%";
    percentage.textContent = progress + "%";

    // Display message when all fields are completed
    if (progress === 100) {
        progressMessage.textContent = "Ready to submit!";
    } else {
        progressMessage.textContent = "";
    }
}

// Listen for changes in all form fields
fields.forEach(function(field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Handle form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Check that all fields are completed
    if (form.checkValidity()) {
        alert("Thank you for joining KampusFit Club!");
        form.reset();
        updateProgress();
    }
});