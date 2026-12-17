const products = [
  {id:1,name:"Studio headphones",category:"Tech",description:"A little focus, wherever you go.",price:48,tag:"BESTSELLER",bg:"#e4e9df",shape:"shape-headphones"},
  {id:2,name:"Daily water bottle",category:"Lifestyle",description:"A simple everyday essential.",price:24,tag:"EVERYDAY PICK",bg:"#dce9e8",shape:"shape-bottle"},
  {id:3,name:"Soft glow table lamp",category:"Home",description:"Warm light for slower evenings.",price:62,tag:"NEW FIND",bg:"#eee4d5",shape:"shape-lamp"},
  {id:4,name:"Weekend carry tote",category:"Lifestyle",description:"Room for the little things.",price:32,tag:"CUSTOMER FAVORITE",bg:"#e8e0d5",shape:"shape-bag"}
];
let cart=[];let activeFilter="All";
const grid=document.getElementById("productGrid");
const money=value=>"$"+value.toFixed(2);
function renderProducts(){
 const shown=activeFilter==="All"?products:products.filter(p=>p.category===activeFilter);
 document.getElementById("resultsLabel").textContent=String(shown.length).padStart(2,"0")+" PRODUCTS";
 grid.innerHTML=shown.map(p=>`<article class="product-card"><div class="product-image" style="background:${p.bg}"><span class="product-tag">${p.tag}</span><div class="shape ${p.shape}"></div></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.description}</p></div><span class="price">${money(p.price)}</span></div><button class="add-button" data-add="${p.id}">Add to bag&nbsp; +</button></article>`).join("");
}
function renderCart(){
 document.getElementById("cartCount").textContent=cart.reduce((n,item)=>n+item.qty,0);
 document.getElementById("subtotal").textContent=money(cart.reduce((n,item)=>n+item.price*item.qty,0));
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(item=>`<div class="cart-item"><div class="cart-thumb" style="background:${item.bg}">✳</div><div class="cart-item-info"><strong>${item.name}</strong><small>${item.qty} × ${money(item.price)}</small></div><button class="remove-item" data-remove="${item.id}">Remove</button></div>`).join(""):'<p class="empty-cart">Your bag is waiting for something good.</p>';
}
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2100)}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","false");document.getElementById("overlay").classList.add("show")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("cartDrawer").setAttribute("aria-hidden","true");document.getElementById("overlay").classList.remove("show")}
grid.addEventListener("click",e=>{const button=e.target.closest("[data-add]");if(!button)return;const product=products.find(p=>p.id===Number(button.dataset.add));const existing=cart.find(p=>p.id===product.id);existing?existing.qty++:cart.push({...product,qty:1});renderCart();toast(product.name+" added to your bag")});
document.getElementById("filters").addEventListener("click",e=>{const button=e.target.closest("[data-filter]");if(!button)return;activeFilter=button.dataset.filter;document.querySelectorAll(".filter").forEach(el=>el.classList.toggle("active",el===button));renderProducts()});
document.getElementById("cartItems").addEventListener("click",e=>{const button=e.target.closest("[data-remove]");if(!button)return;cart=cart.filter(p=>p.id!==Number(button.dataset.remove));renderCart()});
document.getElementById("cartButton").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkoutButton").addEventListener("click",()=>toast("Demo checkout — payment is not enabled."));
document.getElementById("newsletterForm").addEventListener("submit",e=>{e.preventDefault();document.getElementById("formMessage").textContent="Thanks! Newsletter signup is a demo in this version.";document.getElementById("email").value=""});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();