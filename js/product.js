const params=new URLSearchParams(window.location.search);
const id=parseInt(params.get("id"));

const product=products.find(p=>p.id===id);

const container=document.getElementById("product-detail");

if(product){
container.innerHTML=`
<img src="${product.image}" width="300" style="display: block; margin: 0 auto;">
<h2 style="text-align: center;">${product.name}</h2>
<p style="text-align: center;">₹${product.price}</p>
<p style="text-align: center;">⭐ ${product.rating}</p>
<button onclick="addToCart(${product.id})" style="display: block; margin: 0 auto;">Add to Cart</button>
`;
}