document.addEventListener("DOMContentLoaded", () => {
  const loginTab = document.getElementById("loginTab");
  const registerTab = document.getElementById("registerTab");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  const userTab = document.getElementById("userTab");
  const adminTab = document.getElementById("adminTab");

  let role = "User"; // Default role

  // Switch between login/register
  loginTab.addEventListener("click", () => {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    loginTab.classList.add("border-blue-500", "font-semibold");
    registerTab.classList.remove("border-blue-500", "font-semibold");
  });

  registerTab.addEventListener("click", () => {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    registerTab.classList.add("border-blue-500", "font-semibold");
    loginTab.classList.remove("border-blue-500", "font-semibold");
  });

  // Switch between user/admin role
  userTab.addEventListener("click", () => {
    role = "User";
    userTab.classList.add("border-blue-500", "font-semibold");
    adminTab.classList.remove("border-blue-500", "font-semibold");
  });

  adminTab.addEventListener("click", () => {
    role = "Admin";
    adminTab.classList.add("border-blue-500", "font-semibold");
    userTab.classList.remove("border-blue-500", "font-semibold");
  });

  // Handle login
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert(`${role} Logged In Successfully!`);
    window.location.href = "index.html";
  });

  // Handle register
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert(`${role} Registered Successfully!`);
    window.location.href = "index.html";
  });
});
