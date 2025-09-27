const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const rememberMeCheckbox = document.getElementById('rememberMe');
const loginForm = document.getElementById('loginForm');
const welcomeMsg = document.querySelector('#welcome');

// Check if user info exists in localStorage or sessionStorage
window.addEventListener('load', () => {
  const savedUsername = localStorage.getItem('savedUsername') || sessionStorage.getItem('tempUsername');
  if (savedUsername) {
    showWelcome(savedUsername);
  }
});

// Show welcome message
function showWelcome(username) {
  welcomeMsg.textContent = `Welcome, ${username}!`;
  welcomeMsg.style.display = 'block';
  loginForm.style.display = 'none';
}

// Handle form submission
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim(); // Not used here for validation in this example

  if (!username || !password) {
    alert("Please enter both username and password.");
    return;
  }

  // Save username in storage
  if (rememberMeCheckbox.checked) {
    localStorage.setItem('savedUsername', username);
    sessionStorage.removeItem('tempUsername');
  } else {
    sessionStorage.setItem('tempUsername', username);
    localStorage.removeItem('savedUsername');
  }

  showWelcome(username);
});
