const handleLogin = (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    if (email === "student@gmail.com" && password === "123456") {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", email);
        window.location.href = "dashboard.html";
    } else {
        message.textContent = "Invalid email or password. Please try again.";
    }
};

document.getElementById("loginForm").addEventListener("submit", handleLogin);
