// Mobile Navigation Toggle
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("active");
}

// Auto-fill package in Requirements Form when user clicks a Package button
function selectPackage(packageName) {
  const selectBox = document.getElementById("servicePackage");
  selectBox.value = packageName;
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
}

// Modal Open & Close
function openModal(modalId) {
  document.getElementById(modalId).style.display = "flex";
}

function closeModal(modalId) {
  document.getElementById(modalId).style.display = "none";
}

// Toggle Login vs Signup Mode
let isSignupMode = false;

function toggleAuthMode() {
  isSignupMode = !isSignupMode;
  document.getElementById("authTitle").textContent = isSignupMode ? "Create Client Account" : "Client Portal Login";
  document.getElementById("signupNameGroup").style.display = isSignupMode ? "block" : "none";
  document.getElementById("authSubmitBtn").textContent = isSignupMode ? "Sign Up" : "Login";
  document.getElementById("authSwitchText").textContent = isSignupMode ? "Already have an account?" : "Don't have an account?";
  document.getElementById("authSwitchBtn").textContent = isSignupMode ? "Login" : "Sign Up";
  document.getElementById("authMsg").textContent = "";
}

// Demo Login / Signup Handler (Saves session in browser localStorage)
document.getElementById("authForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const email = document.getElementById("authEmail").value.trim();
  const name = document.getElementById("authName").value.trim() || email.split("@")[0];
  const msg = document.getElementById("authMsg");

  localStorage.setItem("muneebtech_user", JSON.stringify({ name, email }));
  msg.textContent = isSignupMode
    ? `Account created for ${name}! (Demo Session Active)`
    : `Welcome back, ${name}! (Demo Session Active)`;

  setTimeout(() => {
    closeModal("authModal");
  }, 1400);
});

// Demo Payment Verification Handler
document.getElementById("paymentForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const method = document.getElementById("payMethod").value;
  const amount = document.getElementById("payAmount").value;
  const trxId = document.getElementById("trxId").value.trim();
  const payMsg = document.getElementById("payMsg");

  payMsg.textContent = `Demo Receipt: PKR ${amount} via ${method} (Trx ID: ${trxId}) submitted for verification.`;
  this.reset();
});

// Project Form Submission Feedback
document.getElementById("projectForm").addEventListener("submit", function () {
  const status = document.getElementById("formStatus");
  status.textContent = "Sending your project requirements to MuneebTech...";
});