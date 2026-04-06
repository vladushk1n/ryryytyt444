function start() {
    alert("Добро пожаловать 🚀");
}

function checkCode() {
    let code = document.getElementById("code").value;

    if (code.includes("for")) {
        alert("✅ Задача решена!");
    } else {
        alert("❌ Попробуй ещё");
    }
}

function login() {
    let email = document.getElementById("email").value;
    let pass = document.getElementById("pass").value;

    if (email && pass) {
        alert("Вход выполнен");
    } else {
        alert("Ошибка");
    }
}