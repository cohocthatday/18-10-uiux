const loginBtn = document.getElementById("loginBtn");
const errorMsg = document.getElementById("errorMsg");

if (localStorage.getItem("loggedIn") === "true") {
    const role = localStorage.getItem("role");
    if (role === "admin") window.location.href = "admin.html";
    else if (role === "user") window.location.href = "home.html";
}

loginBtn.addEventListener("click", () => {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email === "admin@example.com" && password === "123456") {
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("role", "admin");
        window.location.href = "admin.html";
    } else if (email === "user@example.com" && password === "123456") {
        localStorage.setItem("loggedIn", "true");
        localStorage.setItem("role", "user");
        window.location.href = "home.html";
    } else {
        errorMsg.textContent = "Sai email hoặc mật khẩu!";
    }
});
