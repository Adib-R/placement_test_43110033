// Show current month and date
const dateInfo = document.getElementById("date-info");
const now = new Date();
const options = { month: "long", day: "numeric", year: "numeric" };
dateInfo.textContent = now.toLocaleDateString("en-US", options);


const addBtn = document.getElementById("add-btn");
const expenseList = document.getElementById("expense-list");
const expenseName = document.getElementById("expense-name");
const expenseAmount = document.getElementById("expense-amount");
const expenseCategory = document.getElementById("expense-category");
const expenseDate = document.getElementById("expense-date");


addBtn.addEventListener("click", () => {
  const name = expenseName.value.trim();
  const amount = expenseAmount.value.trim();
  const category = expenseCategory.value;
  const date = expenseDate.value;

  if (!name || !amount || !category || !date) {
    alert("Please fill all fields");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${name} - $${amount} | ${category} | ${date}</span>
    <button class="delete-btn">Delete</button>
  `;
  expenseList.appendChild(li);

  expenseName.value = "";
  expenseAmount.value = "";
  expenseCategory.value = "";
  expenseDate.value = "";

  li.querySelector(".delete-btn").addEventListener("click", () => {
    li.remove();
  });
});
