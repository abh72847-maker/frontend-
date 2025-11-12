const API_URL = 'https://eco-reward-system-backend.onrender.com/api';
let user = null;
function toggleAuth(isLogin) {
  document.getElementById('login-form').style.display = isLogin ? 'block' : 'none';
  document.getElementById('register-form').style.display = isLogin ? 'none' : 'block';
}
async function register() {
  const name = document.getElementById('reg-name').value;
  const email = document.getElementById('reg-email').value;
  const password = document.getElementById('reg-password').value;
  const cardId = document.getElementById('reg-card').value;
  const res = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password, cardId })
  });
  const data = await res.json();
  if (res.ok) {
    alert('Registered successfully! Please login.');
    toggleAuth(true);
  } else {
    alert(data.message || 'Registration failed');
  }
}
async function login() {
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  const res = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (res.ok) {
    user = data.user;
    localStorage.setItem('token', data.token);
    showDashboard();
  } else {
    alert(data.message || 'Login failed');
  }
}
function logout() {
  user = null;
  localStorage.removeItem('token');
  document.getElementById('dashboard').style.display = 'none';
  document.getElementById('auth').style.display = 'block';
}
function showDashboard() {
  document.getElementById('auth').style.display = 'none';
  document.getElementById('dashboard').style.display = 'block';
  document.getElementById('user-name').innerText = user.name;
  fetchUserStats();
}
async function submitWaste() {
  const type = document.getElementById('waste-type').value;
  const weight = parseFloat(document.getElementById('waste-weight').value);
  const res = await fetch(`${API_URL}/waste`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    },
    body: JSON.stringify({ type, weight })
  });
  const data = await res.json();
  if (res.ok) {
    alert('Waste submitted successfully!');
    fetchUserStats();
  } else {
    alert(data.message || 'Submission failed');
  }
}
async function fetchUserStats() {
  const res = await fetch(`${API_URL}/me`, {
    headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
  });
  const data = await res.json();
  if (res.ok) {
    document.getElementById('points').innerText = data.points || 0;
    document.getElementById('plastic').innerText = data.totalPlastic || 0;
  }
}
window.onload = async () => {
  const token = localStorage.getItem('token');
  if (token) {
    const res = await fetch(`${API_URL}/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) {
      const data = await res.json();
      user = data;
      showDashboard();
    }
  }
};