document.getElementById("form").addEventListener("submit",function(e){

e.preventDefault();

alert("Order Placed Successfully!");

localStorage.removeItem("cart");

window.location.href="index.html";

function payNow(){

alert("Payment Successful (Demo)");

localStorage.removeItem("cart");

window.location.href="index.html";

}

});