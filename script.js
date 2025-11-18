var total = document.querySelector("h1 span");
var budget = Number(prompt("enter your total budget"));

function updatetotal(){
    total.textContent = budget;
}

// Inputs
var expense_name_input = document.querySelector(".expense-name");
var expense_input = document.querySelector(".expense");
var select_input = document.querySelector("select");

var ul = document.querySelector("ul");

// Add Button Event
document.querySelector(".add").addEventListener("click", () => {

    // Create LI
    let li = document.createElement("li");
    li.innerHTML = `
        <h6 >${expense_name_input.value}</h6>
        <h6 ><span>${expense_input.value}</span> Rupees</h6>
        <h6 >${select_input.value}</h6>
        <button class="remover">Remove</button>
    `;

    // append to UL
    ul.appendChild(li)

    // subtract the budget
    budget = budget - Number(expense_input.value);
    updatetotal();

    // clear inputs (optional)
    expense_name_input.value = "";
    expense_input.value = "";
    select_input.value = "";
});



// Update initial budget
updatetotal();


