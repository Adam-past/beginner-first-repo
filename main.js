document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorMsg = document.getElementById('errorMsg');

    // Ganti dengan username & password yang Anda inginkan
    const validUsername = "olshi";
    const validPassword = "adamtampan125";

    if (username === validUsername && password === validPassword) {
      window.location.href = "dashboard.html";
    } else {
      errorMsg.textContent = "Incorrect username or password.";
      errorMsg.classList.remove('hidden');
    }
  });