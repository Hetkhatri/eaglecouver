/* eagle clavour  Login interactions */

(function () {
  const form = document.getElementById("loginForm");
  const emailEl = document.getElementById("email");
  const passwordEl = document.getElementById("password");
  const toggleBtn = document.getElementById("togglePassword");
  const eyeIcon = document.getElementById("eyeIcon");
  const errorBox = document.getElementById("errorBox");
  const errorText = document.getElementById("errorText");
  const submitBtn = document.getElementById("submitBtn");
  const btnLabel = document.getElementById("btnLabel");

  const EYE = `
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/>
    <circle cx="12" cy="12" r="3"/>`;
  const EYE_OFF = `
    <path d="M9.88 5.09A10.94 10.94 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.06 4.06"/>
    <path d="M6.61 6.61A17.6 17.6 0 0 0 2 12s3.5 7 10 7a10.94 10.94 0 0 0 5.39-1.39"/>
    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/>
    <line x1="2" y1="2" x2="22" y2="22"/>`;

  // Show/hide password
  toggleBtn.addEventListener("click", () => {
    const isHidden = passwordEl.type === "password";
    passwordEl.type = isHidden ? "text" : "password";
    toggleBtn.setAttribute(
      "aria-label",
      isHidden ? "Hide password" : "Show password",
    );
    eyeIcon.innerHTML = isHidden ? EYE_OFF : EYE;
  });

  // Helpers
  function showError(msg) {
    errorText.textContent = msg;
    errorBox.classList.add("show");
  }
  function clearError() {
    errorBox.classList.remove("show");
    errorText.textContent = "";
  }

  [emailEl, passwordEl].forEach((el) =>
    el.addEventListener("input", clearError),
  );

  // Submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearError();

    const email = emailEl.value.trim();
    const password = passwordEl.value;

    if (!email || !password) {
      showError("Please enter your credentials to continue.");
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      showError("Please enter a valid email address.");
      return;
    }

    // Simulated request  frontend demo redirect
    submitBtn.disabled = true;
    btnLabel.textContent = "Signing in…";

    setTimeout(() => {
      // Demo: Always succeed and redirect to the dashboard for now
      window.location.href = "index.html";
    }, 900);
  });
})();


