let cart = JSON.parse(localStorage.getItem("cart")) || [];

const container=document.getElementById("cart-items");

function render(){

let total=0;
container.innerHTML="";

cart.forEach((item,index)=>{

const product=products.find(p=>p.id===item.id);

const div=document.createElement("div");

div.innerHTML=`
<h3>${product.name}</h3>
<p>₹${product.price}</p>

<input type="number" value="${item.qty}" min="1"
onchange="changeQty(${index},this.value)">

<button onclick="removeItem(${index})">Remove</button>
`;

container.appendChild(div);

total += product.price * item.qty;

});

document.getElementById("cart-total").innerText=total;
}

function changeQty(index,val){
cart[index].qty=parseInt(val);
save();
}

function removeItem(index){
cart.splice(index,1);
save();
}

function save(){
localStorage.setItem("cart",JSON.stringify(cart));
render();
}

render();