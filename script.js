// 1. CLIENT-SIDE ROUTING (Bina page reload kiye navigation)
const pages = document.querySelectorAll('.page');
const navButtons = document.querySelectorAll('.nav-btn');

function handleRouting() {
  const currentHash = window.location.hash || '#home';

  pages.forEach(page => {
    if ('#' + page.id === currentHash) {
      page.classList.add('active-page');
    } else {
      page.classList.remove('active-page');
    }
  });

  navButtons.forEach(btn => {
    if (btn.getAttribute('href') === currentHash) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

window.addEventListener('hashchange', handleRouting);
window.addEventListener('load', handleRouting);


// 2. FORM VALIDATION & PASSWORD STRENGTH
const form = document.getElementById('signupForm');
const passwordInput = document.getElementById('password');
const strengthBar = document.getElementById('strengthBar');
const strengthText = document.getElementById('strengthText');

passwordInput.addEventListener('input', () => {
  const value = passwordInput.value;
  let score = 0;

  if (value.length >= 8) score++;
  if (/[0-9]/.test(value)) score++;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;

  switch (score) {
    case 0:
      strengthBar.style.width = '0%';
      strengthBar.style.backgroundColor = 'transparent';
      strengthText.textContent = 'Enter a password';
      break;
    case 1:
      strengthBar.style.width = '25%';
      strengthBar.style.backgroundColor = '#e74c3c';
      strengthText.textContent = 'Weak Password';
      break;
    case 2:
      strengthBar.style.width = '50%';
      strengthBar.style.backgroundColor = '#e67e22';
      strengthText.textContent = 'Medium Password';
      break;
    case 3:
      strengthBar.style.width = '75%';
      strengthBar.style.backgroundColor = '#f1c40f';
      strengthText.textContent = 'Good Password';
      break;
    case 4:
      strengthBar.style.width = '100%';
      strengthBar.style.backgroundColor = '#2ecc71';
      strengthText.textContent = 'Strong Password!';
      break;
  }
});


// 3. DYNAMIC DOM MANIPULATION (Form submit par card append hona)
const userList = document.getElementById('userList');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nameVal = document.getElementById('username').value.trim();
  const emailVal = document.getElementById('email').value.trim();
  const passVal = passwordInput.value;

  if (!nameVal || !emailVal || passVal.length < 8) {
    alert('Please enter all details and ensure password is at least 8 characters long.');
    return;
  }

  // Naya User Card create karna
  const userCard = document.createElement('div');
  userCard.className = 'user-card';
  userCard.innerHTML = `
    <strong>${nameVal}</strong>
    <p style="font-size:0.9rem; color:#555;">${emailVal}</p>
  `;

  // Dashboard par append karna
  userList.appendChild(userCard);

  // Form reset
  form.reset();
  strengthBar.style.width = '0%';
  strengthText.textContent = 'Enter a password';

  // Automatically Dashboard route par redirect karna
  alert('Registration Successful!');
  window.location.hash = '#dashboard';
});