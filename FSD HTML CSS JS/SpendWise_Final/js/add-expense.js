const handleAddExpense = (event) => {
    event.preventDefault();

    const title = document.getElementById("title").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;
    const message = document.getElementById("formMessage");

    if (!title || !category || !date || !Number.isFinite(amount) || amount <= 0) {
        message.textContent = "Please enter valid expense details.";
        return;
    }

    const newExpense = {
        id: Date.now(),
        title: title,
        amount: amount,
        category: category,
        date: date
    };

    expenses.push(newExpense);
    saveExpenses();
    alert("Expense added successfully!");
    window.location.href = "dashboard.html";
};

const expenseForm = document.getElementById("expenseForm");
expenseForm.addEventListener("submit", handleAddExpense);

document.getElementById("date").value = new Date().toISOString().split("T")[0];
