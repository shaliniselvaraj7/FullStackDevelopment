const displayExpenses = () => {
    const searchText = document.getElementById("search").value.toLowerCase().trim();
    const selectedCategory = document.getElementById("filter").value;
    const sortOrder = document.getElementById("sort").value;

    let filteredExpenses = expenses.filter((expense) => {
        const matchesTitle = expense.title.toLowerCase().includes(searchText);
        const matchesCategory = selectedCategory === "all" || expense.category === selectedCategory;
        return matchesTitle && matchesCategory;
    });

    if (sortOrder === "newest") {
        filteredExpenses.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortOrder === "oldest") {
        filteredExpenses.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortOrder === "high") {
        filteredExpenses.sort((a, b) => Number(b.amount) - Number(a.amount));
    } else if (sortOrder === "low") {
        filteredExpenses.sort((a, b) => Number(a.amount) - Number(b.amount));
    }

    const expenseList = document.getElementById("expenseList");
    const emptyMessage = document.getElementById("empty");

    expenseList.innerHTML = filteredExpenses.map((expense) => `
        <tr>
            <td>${escapeHTML(expense.title)}</td>
            <td>${formatMoney(expense.amount)}</td>
            <td>${escapeHTML(expense.category)}</td>
            <td>${escapeHTML(expense.date)}</td>
            <td><button class="delete-btn" data-id="${expense.id}">Delete</button></td>
        </tr>
    `).join("");

    emptyMessage.style.display = filteredExpenses.length === 0 ? "block" : "none";
};

const handleDeleteExpense = (event) => {
    const deleteButton = event.target.closest(".delete-btn");

    if (!deleteButton) {
        return;
    }

    const expenseId = Number(deleteButton.dataset.id);
    const confirmed = confirm("Are you sure you want to delete this expense?");

    if (confirmed) {
        expenses = expenses.filter((expense) => expense.id !== expenseId);
        saveExpenses();
        displayExpenses();
    }
};

document.getElementById("search").addEventListener("input", displayExpenses);
document.getElementById("filter").addEventListener("change", displayExpenses);
document.getElementById("sort").addEventListener("change", displayExpenses);
document.getElementById("expenseList").addEventListener("click", handleDeleteExpense);

displayExpenses();
