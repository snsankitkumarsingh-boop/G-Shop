let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const productList = document.getElementById("product-list");

function displayProducts(list){

if(!productList) return;

productList.innerHTML="";

list.forEach(product=>{

const div = document.createElement("div");
div.className="product";

div.innerHTML=`
<img src="${product.image}" onclick="goToProduct(${product.id})">
<h3>${product.name}</h3>
<p>₹${product.price}</p>
<p>${getStars(product.rating)}</p>

<button onclick="addToCart(${product.id})">Add to Cart</button>
<button onclick="addWishlist(${product.id})">❤️</button>
`;

productList.appendChild(div);

});
}

function getStars(rating){
let stars="";
for(let i=1;i<=5;i++){
stars += i<=rating ? "⭐" : "☆";
}
return stars;
}

function goToProduct(id){
window.location.href=`product.html?id=${id}`;
}

function addToCart(id){

let item = cart.find(i=>i.id===id);

if(item){
item.qty++;
}else{
cart.push({id,qty:1});
}

localStorage.setItem("cart",JSON.stringify(cart));
updateCart();
}

function addWishlist(id){
wishlist.push(id);
localStorage.setItem("wishlist",JSON.stringify(wishlist));
updateWishlist();
}

function updateCart(){
const el=document.getElementById("cart-count");
if(el) el.innerText=cart.length;
}

function updateWishlist(){
const el=document.getElementById("wishlist-count");
if(el) el.innerText="❤️ "+wishlist.length;
}

const search=document.getElementById("search");

if(search){
search.addEventListener("keyup",()=>{
const value=search.value.toLowerCase();
const filtered=products.filter(p=>p.name.toLowerCase().includes(value));
displayProducts(filtered);
});
}

document.addEventListener("DOMContentLoaded",()=>{
displayProducts(products);
updateCart();
updateWishlist();
});