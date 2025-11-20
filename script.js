// In-memory user data (no database)
const USERS = [
    { username: "azhar", password: "1234" },
    { username: "admin", password: "admin123" }
];

function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    const found = USERS.find(u => u.username === user);

    if (!found) {
        showMessage("User not found!", "red");
        return;
    }

    if (found.password !== pass) {
        showMessage("Incorrect password!", "red");
        return;
    }

    showMessage("Login Successful!", "green");
}

function showMessage(msg, color) {
    let r = document.getElementById("result");
    r.innerText = msg;
    r.style.color = color;
}
