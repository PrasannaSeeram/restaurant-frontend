
const menuItems = [
  { id: 1, name: "Chicken Dum-Biryani", details: "Aromatic rice with chicken & spices", price: 375 },
  { id: 2, name: "Spicy Noodles", details: "Hot & spicy noodles tossed with vegetables", price: 180 },
  { id: 3, name: "Mutton Biryani", details: "Aromatic rice cooked with mutton & spices", price: 450 },
  { id: 4, name: "Masala Dosa", details: "Crispy dosa stuffed with potato masala", price: 70 },
  { id: 5, name: "Naan", details: "Fluffy tandoor flatbread", price: 160 },
  { id: 6, name: "Spicy Samosa", details: "Crispy pastry stuffed with spiced potatoes", price: 100 }
];


function addToOrder(id) {
   
  let order = JSON.parse(localStorage.getItem("order")) || [];
  let item = menuItems.find(i => i.id === id);

  if (!item) return;

  let existing = order.find(i => i.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    order.push({ ...item, quantity: 1 });
  }
  localStorage.setItem("order", JSON.stringify(order));
  alert(item.name + " added to order!");
}


function loadOrder() {
  let order = JSON.parse(localStorage.getItem("order")) || [];
  let orderList = document.getElementById("orderList");
  let totalSpan = document.getElementById("op2");

  if (!orderList) return;

  orderList.innerHTML = "";
  let grandTotal = 0;

  if (order.length === 0) {
    orderList.innerHTML = "<p>No items in order.</p>";
    totalSpan.innerText = "₹0";
    return;
  }

  order.forEach(item => {
    let total = item.price * item.quantity;
    grandTotal += total;

    orderList.innerHTML += `
      <div class="order-item">
        <h3>${item.name}</h3>
        <p style="font-size:20px";>${item.details}</p>
        <p style="font-size:20px";>Price: ₹${item.price}</p>
        <p style="font-size:20px";>Quantity: ${item.quantity}</p>
        <p style="font-size:20px";>Total: ₹${total}</p>
        <hr>
      </div>
    `;
  });

  totalSpan.innerText = "₹" + grandTotal;
}


function placeOrder() {
  alert("Your order has been placed.") 
  localStorage.removeItem("order");
  document.getElementById("orderList").innerHTML = "<p>Thank you! Your order has been placed.</p>";
  document.getElementById("op2").innerText = "₹0";
}
