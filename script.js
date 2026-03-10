let menu = JSON.parse(localStorage.getItem("menu")) || [
{
name:"Burger",
price:5,
image:"https://i.imgur.com/0umadnY.jpg"
},
{
name:"Pizza",
price:8,
image:"https://i.imgur.com/eTmWoAN.jpg"
}
];

let cart = [];
let total = 0;

/* RUN FUNCTIONS */

displayMenu();
displayAdminMenu();
displayOrders();


// ======================
// SHOW CUSTOMER MENU
// ======================

function displayMenu(){

let container = document.getElementById("menu");

if(!container) return;

container.innerHTML="";

menu.forEach((food,index)=>{

container.innerHTML += `
<div class="food">

<img src="${food.image}">

<h3>${food.name}</h3>

<p>$${food.price}</p>

<button onclick="addToCart(${index})">Add</button>

</div>
`;

});

}


// ======================
// ADD TO CART
// ======================

function addToCart(index){

let food = menu[index];

cart.push(food);

total += Number(food.price);

document.getElementById("cart").innerHTML +=
`<li>${food.name} - $${food.price}</li>`;

document.getElementById("total").innerText = total;

}


// ======================
// PLACE ORDER
// ======================

function placeOrder(){

let name = document.getElementById("customerName").value;
let table = document.getElementById("tableNumber").value;

if(name === ""){
alert("Enter your name");
return;
}

let orders = JSON.parse(localStorage.getItem("orders")) || [];

orders.push({
customer:name,
table:table,
items:cart,
total:total,
time:new Date().toLocaleTimeString()
});

localStorage.setItem("orders",JSON.stringify(orders));

alert("Order sent to kitchen!");

cart=[];
total=0;

document.getElementById("cart").innerHTML="";
document.getElementById("total").innerText="0";

}


// ======================
// SHOW KITCHEN ORDERS
// ======================

function displayOrders(){

let container = document.getElementById("orders");

if(!container) return;

let orders = JSON.parse(localStorage.getItem("orders")) || [];

container.innerHTML="";

orders.forEach((order,index)=>{

let items = order.items.map(food => food.name).join(", ");

container.innerHTML += `
<div class="food">

<h3>${order.customer}</h3>

<p>Table: ${order.table}</p>

<p>${items}</p>

<p>Total: $${order.total}</p>

<p>Time: ${order.time}</p>

<button onclick="completeOrder(${index})">Complete</button>

</div>
`;

});

}


// ======================
// COMPLETE ORDER
// ======================

function completeOrder(index){

let orders = JSON.parse(localStorage.getItem("orders")) || [];

orders.splice(index,1);

localStorage.setItem("orders",JSON.stringify(orders));

displayOrders();

}


// ======================
// ADMIN ADD FOOD
// ======================

function addFood(){

let name=document.getElementById("foodName").value;
let price=document.getElementById("foodPrice").value;
let image=document.getElementById("foodImage").value;

menu.push({
name:name,
price:price,
image:image
});

localStorage.setItem("menu",JSON.stringify(menu));

displayMenu();
displayAdminMenu();

}


// ======================
// ADMIN SHOW MENU
// ======================

function displayAdminMenu(){

let container=document.getElementById("adminMenu");

if(!container) return;

container.innerHTML="";

menu.forEach((food,index)=>{

container.innerHTML += `
<div class="food">

<img src="${food.image}">

<h3>${food.name}</h3>

<p>$${food.price}</p>

<button onclick="editFood(${index})">Edit</button>

<button onclick="deleteFood(${index})">Delete</button>

</div>
`;

});

}


// ======================
// DELETE FOOD
// ======================

function deleteFood(index){

menu.splice(index,1);

localStorage.setItem("menu",JSON.stringify(menu));

displayMenu();
displayAdminMenu();

}


// ======================
// EDIT FOOD
// ======================

function editFood(index){

let newName = prompt("Enter new food name", menu[index].name);
let newPrice = prompt("Enter new price", menu[index].price);
let newImage = prompt("Enter new image URL", menu[index].image);

if(newName !== null && newPrice !== null){

menu[index].name = newName;
menu[index].price = newPrice;
menu[index].image = newImage;

localStorage.setItem("menu",JSON.stringify(menu));

displayMenu();
displayAdminMenu();

}

}