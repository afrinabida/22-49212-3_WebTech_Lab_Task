const themeBtn = document.getElementById("themeBtn");
let darkMode = false;

themeBtn.onclick = function () {
  if (!darkMode) {
    document.body.style.background = "black";
    document.body.style.color = "white";
    themeBtn.textContent = "Light Mode";
    darkMode = true;
  } else {
    document.body.style.background = "white";
    document.body.style.color = "black";
    themeBtn.textContent = "Dark Mode";
    darkMode = false;
  }
};

let hour = new Date().getHours();
let greet;

if (hour < 12) greet = "Good Morning!";
else if (hour < 18) greet = "Good Afternoon!";
else greet = "Good Evening!";

document.getElementById("greeting").innerText = greet;

function showSection(sectionId) {
  document.getElementById("about").style.display = "none";
  document.getElementById("projects").style.display = "none";
  document.getElementById("contact").style.display = "none";

  document.getElementById(sectionId).style.display = "block";
}

function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  document.getElementById("nameError").textContent = "";
  document.getElementById("emailError").textContent = "";
  document.getElementById("msgError").textContent = "";
  document.getElementById("success").textContent = "";

  let valid = true;

  if (name === "") {
    document.getElementById("nameError").textContent = "Name is required!";
    valid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    document.getElementById("emailError").textContent = "Invalid email!";
    valid = false;
  }

  if (message.length < 10) {
    document.getElementById("msgError").textContent = "Message must be at least 10 characters!";
    valid = false;
  }

  if (valid) {
    document.getElementById("success").textContent = "Message Sent Successfully!";
  }
}
