document.addEventListener("DOMContentLoaded", function () {
    const budgetInput = document.getElementById("budget");
    const amountInput = document.getElementById("amount");
    
    function allowOnlyNumbers(input) {
        input.addEventListener("input", function () {
            this.value = this.value.replace(/[^0-9.]/g, ""); // Allow only numbers and decimal point
        });
    }
    
    allowOnlyNumbers(budgetInput);
    allowOnlyNumbers(amountInput);
    
    let budgetData = JSON.parse(localStorage.getItem("budgetData")) || {
        totalBudget: 0,
        totalExpenses: 0,
        budgetLeft: 0,
        expenses: []
    };

    function updateUI() {
        document.getElementById('totalBudget').textContent = budgetData.totalBudget.toFixed(2);
        document.getElementById('totalExpenses').textContent = budgetData.totalExpenses.toFixed(2);
        document.getElementById('budgetLeft').textContent = budgetData.budgetLeft.toFixed(2);

        let tableBody = document.querySelector('.table-container tbody');
        tableBody.innerHTML = '';
        budgetData.expenses.forEach(function (expense, index) {
            let row = document.createElement('tr');
            row.innerHTML = `
                <td>${expense.title}</td>
                <td>${expense.amount.toFixed(2)}</td>
                <td><button class="btn btn-sm btn-danger remove-btn" data-index="${index}">Remove</button></td>
            `;
            tableBody.appendChild(row);
        });
    }

    function updateLocalStorage() {
        localStorage.setItem("budgetData", JSON.stringify(budgetData));
    }

    updateUI();

    document.querySelector('.add-budget-container form').addEventListener('submit', function (event) {
        event.preventDefault();
        let budgetAmount = parseFloat(budgetInput.value.trim());

        if (isNaN(budgetAmount) || budgetAmount <= 0) {
            alert('Please enter a valid budget amount.');
            return;
        }

        budgetData.totalBudget += budgetAmount;
        budgetData.budgetLeft += budgetAmount;
        updateLocalStorage();
        updateUI();
        budgetInput.value = '';
    });

    document.querySelector('.add-expense-container form').addEventListener('submit', function (event) {
        event.preventDefault();
        let expenseTitle = document.getElementById('expense').value.trim();
        let expenseAmount = parseFloat(amountInput.value.trim());

        if (expenseTitle === '' || isNaN(expenseAmount) || expenseAmount <= 0) {
            alert('Please enter a valid expense.');
            return;
        }

        budgetData.expenses.push({
            title: expenseTitle,
            amount: expenseAmount
        });
        budgetData.totalExpenses += expenseAmount;
        budgetData.budgetLeft -= expenseAmount;
        updateLocalStorage();
        updateUI();
        document.getElementById('expense').value = '';
        amountInput.value = '';
    });

    document.querySelector('.table-container').addEventListener('click', function (event) {
        if (event.target.classList.contains("remove-btn")) {
            if (confirm("Are you sure you want to remove this expense?")) {
                let index = event.target.getAttribute("data-index");
                let removedExpense = budgetData.expenses.splice(index, 1)[0];
                budgetData.totalExpenses -= removedExpense.amount;
                budgetData.budgetLeft += removedExpense.amount;
                updateLocalStorage();
                updateUI();
            }
        }
    });

    window.resetAll = function () {
        if (confirm("Are you sure you want to reset everything?")) {
            budgetData = {
                totalBudget: 0,
                totalExpenses: 0,
                budgetLeft: 0,
                expenses: []
            };
            updateLocalStorage();
            updateUI();
        }
    };
});
