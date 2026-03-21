const API_URL = 'http://localhost:8000';

// Регистрация
if (document.getElementById('registerForm')) {
    document.getElementById('registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });

        const messageDiv = document.getElementById('message');
        if (response.ok) {
            messageDiv.style.color = 'green';
            messageDiv.innerText = 'Регистрация успешна! Теперь войдите.';
            setTimeout(() => { window.location.href = 'login.html'; }, 1500);
        } else {
            const error = await response.json();
            messageDiv.innerText = error.detail || 'Ошибка регистрации';
        }
    });
}

// Логин
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const messageDiv = document.getElementById('message');
        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('token', data.access_token);
            window.location.href = 'main.html';
        } else {
            const error = await response.json();
            messageDiv.innerText = error.detail || 'Ошибка входа';
        }
    });
}

// Главная страница
if (window.location.pathname.includes('main.html')) {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
    }

    fetch(`${API_URL}/users/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
    })
    .then(response => {
        if (response.ok) {
            return response.json();
        } else {
            throw new Error();
        }
    })
    .then(user => {
        document.getElementById('username').innerText = user.username;
        document.getElementById('userInfo').innerHTML = `<p>Email: ${user.email}</p>`;
    })
    .catch(() => {
        localStorage.removeItem('token');
        window.location.href = 'login.html';
    });

    document.getElementById('logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('token');
        window.location.href = 'login.html';
    });
}