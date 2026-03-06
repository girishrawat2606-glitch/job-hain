// DOM Elements
const authModal = document.getElementById('auth-modal');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const tabButtons = document.querySelectorAll('.tab-btn');
const authTriggers = document.querySelectorAll('.auth-buttons .btn');
const closeModalBtn = document.querySelector('.modal-close');

// Modal Toggle Logic
function openModal(mode = 'login') {
    authModal.classList.add('active');
    switchTab(mode);
}

function closeModal() {
    authModal.classList.remove('active');
}

function switchTab(mode) {
    tabButtons.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === mode);
    });
    loginForm.classList.toggle('active', mode === 'login');
    registerForm.classList.toggle('active', mode === 'register');
}

// Event Listeners
authTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
        const mode = btn.innerText.toLowerCase().includes('join') ? 'register' : 'login';
        openModal(mode);
    });
});

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        switchTab(btn.dataset.tab);
    });
});

closeModalBtn.addEventListener('click', closeModal);

// Close on outside click
authModal.addEventListener('click', (e) => {
    if (e.target === authModal) closeModal();
});

// Form Submissions
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login functionality will be implemented in the next step!');
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Registration functionality will be implemented in the next step!');
});

// Initialize Lucide Icons
if (window.lucide) {
    lucide.createIcons();
}

console.log('HireStream App Initialized');
