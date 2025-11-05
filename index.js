import { menuArray } from "./data.js";

const menuItems = document.getElementById("menu-items");
const yourOrder = document.getElementById("your-order");
const completeOrderBtn = document.getElementById("complete-order-btn");
const paymentDetails = document.getElementById("payment-details");
const cardSumbitBtn = document.getElementById("card-submit-btn");

let paymentConfirmed = false;

const htmlStrings = menuArray.map((item) => {
  return `<div class="menu-item flex" id="${item.id}">
        <div class="flex">
            <p class="menu-pic">${item.emoji}</p>
            <div class="item-info">
                <h3 class="item-name">${item.name}</h3>
                <p class="ingredients">${item.ingredients.join(", ")}</p> 
                <p class="item-price">$${item.price}</p>
            </div>
        </div>
        <button data-add="${item.id}" class="add-item">+</button>
    </div>`;
});

menuItems.innerHTML = htmlStrings.join("");

document.addEventListener("click", (e) => {
  if (e.target.dataset.add) {
    handleClickAdd(parseInt(e.target.dataset.add));
  }
  if (e.target.dataset.remove) {
    handleClickRemove(parseInt(e.target.dataset.remove));
  }
  if (e.target.id === "complete-order-btn") {
    handleCompleteOrder();
  }
  if (e.target.id === "card-submit-btn") {
    e.preventDefault();
    handlePayment();
  }
});

let orderArray = [];

function handleClickAdd(itemId) {
  const menuItem = menuArray[itemId];
  if (menuItem) {
    orderArray.push(menuItem);
    renderOrder();
  }
}

function handleClickRemove(removeIndex) {
  if (removeIndex >= 0 && removeIndex < orderArray.length) {
    orderArray.splice(removeIndex, 1);
    renderOrder();
  }
}

function renderOrder() {
  if (orderArray.length === 0 && !paymentConfirmed) {
    yourOrder.innerHTML = "<p>Your order is empty.</p>";
    completeOrderBtn.style.display = "none";
    return;
  }

  const orderHtml = orderArray
    .map((item, index) => {
      return `
            <div class="ordered-items">
                <div class="item">
                    <p class="ordered-item">${item.name}</p>
                    <button class="remove" data-remove="${index}">remove</button>
                </div>
                <p>$${item.price}</p>
            </div>
        `;
    })
    .join("");

  const total = orderArray.reduce((sum, item) => sum + item.price, 0);

  yourOrder.innerHTML = `
        <h3>Your Order</h3>
        <div class="order-list">${orderHtml}</div>
        <div class="total">
        <p class="ordered-item">Total Price:</p>
        <p>$${total}</p>
    `;

  completeOrderBtn.style.display = "block";
}

function handleCompleteOrder() {
  paymentDetails.style.display = "flex";
  cardSumbitBtn.style.display = "block";
}

function handlePayment() {
  const name = document.getElementById("name-input").value.trim() || "Customer";
  paymentDetails.style.display = "none";
  completeOrderBtn.style.display = "none";
  orderArray = [];
  paymentConfirmed = true;
  yourOrder.innerHTML = `<p class="order-confirmed-message">Thanks, ${name}! Your order is on its way!</p>`;
}
