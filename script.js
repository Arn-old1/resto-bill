let orderItems = [];
let orderPrices = [];
const TAX_RATE = 0.18;

function getPrice(item) {
  let price;
  switch (item) {
    case "burger":
      price = 25000;
      break;
    case "pizza":
      price = 35000;
      break;
    case "pasta":
      price = 20000;
      break;
    case "juice":
      price = 8000;
      break;
    case "soda":
      price = 5000;
      break;
    case "water":
      price = 3000;
      break;
    case "icecream":
      price = 12000;
      break;
    case "cake":
      price = 18000;
      break;
  }
  return price;
}

function calculateTotal(prices) {
  let total = 0;
  for (let i = 0; i < prices.length; i++) {
    total += prices[i];
  }
  return total;
}

function calculateTax(total) {
  return total * TAX_RATE;
}

function updateTotals() {
  let total = calculateTotal(orderPrices);
  let tax = calculateTax(total);
  let discount =
    total > 100000 ? total * 0.1 : total > 50000 ? total * 0.05 : 0;
  let final = total - discount + tax;

  document.getElementById(
    "subtotalDisplay"
  ).textContent = `UGX ${total.toLocaleString()}`;
  document.getElementById(
    "taxDisplay"
  ).textContent = `UGX ${tax.toLocaleString()}`;
  document.getElementById(
    "discountDisplay"
  ).textContent = `UGX ${discount.toLocaleString()}`;
  document.getElementById(
    "totalDisplay"
  ).textContent = `UGX ${final.toLocaleString()}`;
}

function renderOrderList() {
  const list = document.getElementById("orderList");
  if (orderItems.length === 0) {
    list.innerHTML = '<p class="empty-state">No items added yet</p>';
    return;
  }
  list.innerHTML = "";
  for (let i = 0; i < orderItems.length; i++) {
    let div = document.createElement("div");
    div.className = "order-item";
    div.innerHTML = `
      <span class="item-name">${orderItems[i]}</span>
      <span class="item-price">UGX ${orderPrices[i].toLocaleString()}</span>
    `;
    list.appendChild(div);
  }
}

document.getElementById("addBtn").onclick = function () {
  let item = document.getElementById("item").value;
  let quantity = Number(document.getElementById("quantity").value);
  if (!quantity || quantity < 1) return;
  let price = getPrice(item);
  let subtotal = price * quantity;
  orderItems.push(item);
  orderPrices.push(subtotal);
  renderOrderList();
  updateTotals();
};

document.getElementById("generateBtn").onclick = function () {
  let customerName = document.getElementById("customerName").value || "Guest";
  let total = calculateTotal(orderPrices);
  let tax = calculateTax(total);
  let discount =
    total > 100000 ? total * 0.1 : total > 50000 ? total * 0.05 : 0;
  let final = total - discount + tax;
  let discountLabel = total > 100000 ? "10%" : total > 50000 ? "5%" : "0%";

  const bill = document.getElementById("billSummary");
  bill.className = "active";
  bill.innerHTML = `
    <div class="receipt-header">
      <h3>🍽️ Resto Bill</h3>
      <div>Customer: ${customerName}</div>
      <div style="font-size:0.7rem;color:#999">${new Date().toLocaleString()}</div>
    </div>
    ${orderItems
      .map(
        (item, i) => `
      <div class="receipt-row">
        <span>${item}</span>
        <span>UGX ${orderPrices[i].toLocaleString()}</span>
      </div>
    `
      )
      .join("")}
    <hr class="receipt-divider"/>
    <div class="receipt-row"><span>Subtotal</span><span>UGX ${total.toLocaleString()}</span></div>
    <div class="receipt-row"><span>Tax (18%)</span><span>UGX ${tax.toLocaleString()}</span></div>
    <div class="receipt-row"><span>Discount (${discountLabel})</span><span>- UGX ${discount.toLocaleString()}</span></div>
    <hr class="receipt-divider"/>
    <div class="receipt-total"><span>TOTAL</span><span>UGX ${final.toLocaleString()}</span></div>
    <div class="receipt-footer">Thank you for dining with us! 🙏</div>
  `;
};

document.getElementById("clearBtn").onclick = function () {
  orderItems = [];
  orderPrices = [];
  document.getElementById("customerName").value = "";
  document.getElementById("quantity").value = "";
  document.getElementById("billSummary").className = "";
  document.getElementById("billSummary").innerHTML = "";
  renderOrderList();
  updateTotals();
};
