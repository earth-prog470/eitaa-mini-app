
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const transactionList = document.getElementById("transactionList");

let transactions = JSON.parse(
  localStorage.getItem("myTransactions") || "[]"
);

const money = (value) =>
  value.toLocaleString("fa-IR") + " تومان";

function saveData() {
  localStorage.setItem(
    "myTransactions",
    JSON.stringify(transactions)
  );
}

function render() {
  let income = 0;
  let expense = 0;

  transactionList.innerHTML = "";

  transactions.forEach((item, index) => {
    if (item.type === "income") {
      income += item.amount;
    } else {
      expense += item.amount;
    }

    const li = document.createElement("li");

    const info = document.createElement("div");
    const name = document.createElement("strong");
    const details = document.createElement("div");

    name.textContent = item.title;
    details.textContent =
      item.category + " | " + money(item.amount);

    info.append(name, details);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "حذف";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", () => {
      transactions.splice(index, 1);
      saveData();
      render();
    });

    const amount = document.createElement("span");
    amount.textContent =
      (item.type === "income" ? "+" : "-") +
      money(item.amount);

    amount.style.color =
      item.type === "income" ? "#16a34a" : "#dc2626";

    li.append(info, amount, deleteBtn);
    transactionList.appendChild(li);
  });

  balanceEl.textContent = money(income - expense);
  incomeEl.textContent = money(income);
  expenseEl.textContent = money(expense);
}

document
  .getElementById("addTransaction")
  .addEventListener("click", () => {
    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);

    if (!title || !Number.isFinite(amount) || amount <= 0) {
      alert("عنوان و مبلغ معتبر وارد کن!");
      return;
    }

    transactions.push({
      title,
      amount,
      type: typeInput.value,
      category: categoryInput.value,
      date: new Date().toISOString()
    });

    saveData();

    titleInput.value = "";
    amountInput.value = "";

    render();
  });

render();
