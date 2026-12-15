const updateDashboard = () => {
    const total = expenses.reduce((sum, expense) => sum + Number(expense.amount), 0);
    const count = expenses.length;
    const highest = count > 0 ? Math.max(...expenses.map((expense) => Number(expense.amount))) : 0;
    const average = count > 0 ? total / count : 0;

    document.getElementById("totalAmount").textContent = formatMoney(total);
    document.getElementById("transactionCount").textContent = count;
    document.getElementById("highestExpense").textContent = formatMoney(highest);
    document.getElementById("averageExpense").textContent = formatMoney(average);

    const welcomeText = document.getElementById("welcomeText");
    const userEmail = localStorage.getItem("userEmail");
    welcomeText.textContent = userEmail ? `Welcome, ${userEmail}` : "Welcome!";

    const recentExpenses = document.getElementById("recentExpenses");
    const recentEmpty = document.getElementById("recentEmpty");
    const latestExpenses = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

    recentExpenses.innerHTML = latestExpenses.map((expense) => `
        <div class="recent-row">
            <span>${escapeHTML(expense.title)} (${escapeHTML(expense.category)})</span>
            <span class="recent-amount">${formatMoney(expense.amount)}</span>
        </div>
    `).join("");

    recentEmpty.style.display = count === 0 ? "block" : "none";
};

updateDashboard();
