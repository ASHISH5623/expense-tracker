
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

const form = document.getElementById("transaction-form");
const transactionList = document.getElementById("transaction-list");

let transactions = [];

console.log("Expense Tracker Connected Successfully!");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = document.getElementById("text").value;

    const amount = Number(
        document.getElementById("amount").value
    );

    const type = document.getElementById("type").value;

    const transaction = {
        id: Date.now(),
        text: text,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    console.log(transactions);

    displayTransactions();
    
    updateBalance();

    form.reset();

});

function displayTransactions() {

    transactionList.innerHTML = "";

    transactions.forEach(function(transaction) {

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${transaction.text}</span>
            <span>
                ${transaction.type === "income" ? "+" : "-"}
                ₹${transaction.amount}
            </span>
        `;

        transactionList.appendChild(li);

    });

}

function updateBalance() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {

            totalIncome += transaction.amount;

        } else {

            totalExpense += transaction.amount;

        }

    });

    const totalBalance = totalIncome - totalExpense;

    balance.innerText = "₹" + totalBalance;

    income.innerText = "₹" + totalIncome;

    expense.innerText = "₹" + totalExpense;

}
