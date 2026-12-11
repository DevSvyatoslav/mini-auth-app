const API_URL = '';

async function getErrorMessage(response, fallback) {
    try {
        const body = await response.json();
        return typeof body.detail === 'string' ? body.detail : fallback;
    } catch {
        return fallback;
    }
}

function showMessage(element, message, isError = true) {
    element.textContent = message;
    element.style.color = isError ? '#dc2626' : '#16a34a';
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const message = document.getElementById('message');
        const username = document.getElementById('username').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        try {
            const response = await fetch(`${API_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password }),
            });

            if (!response.ok) {
                showMessage(message, await getErrorMessage(response, 'Ошибка регистрации'));
                return;
            }

            showMessage(message, 'Регистрация успешна! Теперь войдите.', false);
            setTimeout(() => { window.location.href = 'login.html'; }, 1200);
        } catch {
            showMessage(message, 'Не удалось подключиться к серверу. Попробуйте позже.');
        }
    });
}

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        const message = document.getElementById('message');
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;

        try {
            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            if (!response.ok) {
                showMessage(message, await getErrorMessage(response, 'Ошибка входа'));
                return;
            }

            const data = await response.json();
            localStorage.setItem('token', data.access_token);
            window.location.href = 'main.html';
        } catch {
            showMessage(message, 'Не удалось подключиться к серверу. Попробуйте позже.');
        }
    });
}

if (window.location.pathname.endsWith('/main.html')) {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.replace('login.html');
    } else {
        const message = document.getElementById('message');
        const logoutButton = document.getElementById('logoutBtn');

        logoutButton.addEventListener('click', () => {
            localStorage.removeItem('token');
            window.location.replace('login.html');
        });

        fetch(`${API_URL}/users/me`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then(async (response) => {
                if (response.status === 401) {
                    localStorage.removeItem('token');
                    window.location.replace('login.html');
                    return null;
                }
                if (!response.ok) {
                    throw new Error(await getErrorMessage(response, 'Не удалось загрузить профиль'));
                }
                return response.json();
            })
            .then((user) => {
                if (!user) return;
                document.getElementById('username').textContent = user.username;
                document.getElementById('userInfo').textContent = `Email: ${user.email}`;
            })
            .catch((error) => {
                showMessage(message, error.message || 'Не удалось подключиться к серверу.');
            });
    }
}
