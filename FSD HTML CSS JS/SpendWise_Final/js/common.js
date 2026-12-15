let expenses = JSON.parse(localStorage.getItem("spendwiseExpenses")) || [];

const saveExpenses = () => {
    localStorage.setItem("spendwiseExpenses", JSON.stringify(expenses));
};

const formatMoney = (amount) => {
    return "₹" + Number(amount).toLocaleString("en-IN", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
};

const escapeHTML = (value) => {
    return String(value).replace(/[&<>"']/g, (character) => {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };
        return characters[character];
    });
};

const checkLogin = () => {
    if (localStorage.getItem("isLoggedIn") !== "true") {
        window.location.href = "index.html";
    }
};

const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    window.location.href = "index.html";
};

checkLogin();

const logoutButton = document.getElementById("logoutBtn");
if (logoutButton) {
    logoutButton.addEventListener("click", handleLogout);
}
