const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const strengthProgress = document.getElementById("strengthProgress");
const percentage = document.getElementById("percentage");
const crackTime = document.getElementById("crackTime");
const securityMessage = document.getElementById("securityMessage");
const strengthText = document.getElementById("strengthText");
const copyButton = document.getElementById("copyPassword");


// Show / Hide Password
togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "🙈";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "👁";
    }

});


// Analyze password while typing
passwordInput.addEventListener("input", function () {

    const password = passwordInput.value;

    // Reset when empty
    if (password === "") {
        resetAnalyzer();
        return;
    }

    // Password checks
    const lengthOk = password.length >= 8;
    const uppercaseOk = /[A-Z]/.test(password);
    const lowercaseOk = /[a-z]/.test(password);
    const numberOk = /[0-9]/.test(password);
    const symbolOk = /[^A-Za-z0-9]/.test(password);

    // Calculate score
    let score = 0;

    if (lengthOk) score++;
    if (uppercaseOk) score++;
    if (lowercaseOk) score++;
    if (numberOk) score++;
    if (symbolOk) score++;

    // Percentage
    const resultPercentage = score * 20;

    percentage.textContent = resultPercentage + "%";
    strengthProgress.style.width = resultPercentage + "%";

    // Update requirements
    updateRequirement("lengthCheck", lengthOk);
    updateRequirement("uppercaseCheck", uppercaseOk);
    updateRequirement("lowercaseCheck", lowercaseOk);
    updateRequirement("numberCheck", numberOk);
    updateRequirement("symbolCheck", symbolOk);

    // Strength result
    if (score <= 2) {

        crackTime.textContent = "Seconds";
        securityMessage.textContent =
            "Password needs improvement. Add more security features.";
        strengthText.textContent =
            "Password strength: Weak 😟";

    } else if (score <= 4) {

        crackTime.textContent = "Minutes to Hours";
        securityMessage.textContent =
            "Good, but you can make it stronger.";
        strengthText.textContent =
            "Password strength: Medium 🙂";

    } else {

        crackTime.textContent = "Centuries";
        securityMessage.textContent =
            "Excellent! Highly secure password.";
        strengthText.textContent =
            "Password strength: Strong 😎";

    }

});


// Update requirement
function updateRequirement(id, isValid) {

    const element = document.getElementById(id);

    if (isValid) {
        element.classList.add("valid");
        element.classList.remove("invalid");
    } else {
        element.classList.add("invalid");
        element.classList.remove("valid");
    }

}


// Reset analyzer
function resetAnalyzer() {

    percentage.textContent = "0%";
    strengthProgress.style.width = "0%";

    crackTime.textContent = "—";

    securityMessage.textContent =
        "Enter a password to analyze its security.";

    strengthText.textContent =
        "Start typing to check password strength.";

    updateRequirement("lengthCheck", false);
    updateRequirement("uppercaseCheck", false);
    updateRequirement("lowercaseCheck", false);
    updateRequirement("numberCheck", false);
    updateRequirement("symbolCheck", false);

}


// Copy password
copyButton.addEventListener("click", async function () {

    const password = passwordInput.value;

    if (password === "") {
        alert("Please enter a password first.");
        return;
    }

    try {

        await navigator.clipboard.writeText(password);

        copyButton.textContent = "✅ Password Copied!";

        setTimeout(function () {
            copyButton.textContent = "📋 Copy Password";
        }, 1500);

    } catch (error) {

        alert("Unable to copy the password.");

    }

});
