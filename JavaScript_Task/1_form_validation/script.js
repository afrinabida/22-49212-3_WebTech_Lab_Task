const nameTF = document.getElementById("nameTF");
const emailTF = document.getElementById("emailTF");
const passwordTF = document.getElementById("password");
const confirmPasswordTF = document.getElementById("confirmPassword");
const phoneTF = document.getElementById("phoneNumber");

const nameERR = document.getElementById("nameERR");
const emailERR = document.getElementById("emailERR");
const passwordERR = document.getElementById("passwordERR");
const confirmPasswordERR = document.getElementById("confirmPasswordERR");
const phoneERR = document.getElementById("phoneERR");
const successMSG = document.getElementById("successMSG");

document.getElementById("signupForm").addEventListener("submit", function(event) {
    event.preventDefault(); 
    validateForm();
});

function validateForm() {
    let isErr = false;

    nameERR.innerHTML = "";
    emailERR.innerHTML = "";
    passwordERR.innerHTML = "";
    confirmPasswordERR.innerHTML = "";
    phoneERR.innerHTML = "";
    successMSG.innerHTML = "";

    let nameRegex = /^[A-Za-z ]+$/;
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phoneRegex = /^[0-9]+$/;

    if (nameTF.value.trim() === "") {
        isErr = true;
        nameERR.innerHTML = "Name cannot be empty";
    } else if (!nameRegex.test(nameTF.value)) {
        isErr = true;
        nameERR.innerHTML = "Name cannot contain special characters or numbers";
    }

    if (emailTF.value.trim() === "") {
        isErr = true;
        emailERR.innerHTML = "Email cannot be empty";
    } else if (!emailPattern.test(emailTF.value)) {
        isErr = true;
        emailERR.innerHTML = "Email must contain '@' and '.' in proper format";
    }

    if (passwordTF.value.trim() === "") {
        isErr = true;
        passwordERR.innerHTML = "Password cannot be empty";
    } else if (passwordTF.value.length < 6) {
        isErr = true;
        passwordERR.innerHTML = "Password must be at least 6 characters";
    }

    if (confirmPasswordTF.value.trim() === "") {
        isErr = true;
        confirmPasswordERR.innerHTML = "Confirm password cannot be empty";
    } else if (confirmPasswordTF.value !== passwordTF.value) {
        isErr = true;
        confirmPasswordERR.innerHTML = "Passwords do not match";
    }

    if (phoneTF.value.trim() === "") {
        isErr = true;
        phoneERR.innerHTML = "Phone number cannot be empty";
    } else if (!phoneRegex.test(phoneTF.value)) {
        isErr = true;
        phoneERR.innerHTML = "Phone number must contain digits only";
    }

    if (!isErr) {
        successMSG.innerHTML = " Registration Successful!";
    }
}
