

 
const products = [
  {
    id: 1,
    name: "Gold Necklace Set",
    fakePrice: 2999,
    price: 1999,
    discount: "↓40%",
    img: "images/jewellery.png",
    details: "Elegant gold-plated necklace set for special occasions."
  },
  {
    id: 2,
 
    name: "Gold Necklace Set",
    fakePrice: 2999,
    price: 1999,
    discount: "↓40%",
    img: "images/jewellery.png",
    details: "Stylish silver earrings that go with any outfit."
  },
  {
    id: 3,
   
    name: "Gold Necklace Set",
    fakePrice: 2999,
    price: 1999,
    discount: "↓40%",
    img: "images/jewellery.png",
    details: "Shiny diamond ring with a premium finish."
  },
  {
    id: 4,
   
    name: "Gold Necklace Set",
    fakePrice: 2999,
    price: 1999,
    discount: "↓40%",
    img: "images/jewellery.png",
    details: "Elegant pearl bracelet perfect for gifting."
  },
  {
    id: 5,
 
    name: "Gold Necklace Set",
    fakePrice: 2999,
    price: 1999,
    discount: "↓40%",
    img: "images/jewellery.png",
    details: "Traditional Kundan choker with royal design."
  },
  {
    id: 6,
   
    name: "Gold Necklace Set",
    fakePrice: 2999,
    price: 1999,
    discount: "↓40%",
    img: "images/jewellery.png",
    details: "Traditional Kundan choker with royal design."
  },
  // 🧡 15 aur dummy products
];

 

// 🛒 CART HANDLING
let cart = JSON.parse(localStorage.getItem("cart")) || [];

//  Display products on homepage
const productGrid = document.getElementById("productGrid");
if (productGrid) {
  products.forEach((p) => {
    const div = document.createElement("div");
    div.classList.add("product-card");
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}" onclick="openProduct(${p.id})">
      <h3 id = "h3-name">${p.name}</h3>
      <P class = "p-details">${p.details}</P>
       <div class = "p-b">
          <p class="discount  " >${p.discount}</p>
          <p class="fakePrice  " >₹${p.fakePrice}</p>
          <p class="price " >₹${p.price}</p>
       </div>
      <div class="btns">
        <button class="buy-btn" onclick="buyNow(${p.id})">Buy Now</button>
        <button class="cart-btn" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
    productGrid.appendChild(div);
  });
}

// Add to cart
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

// Buy Now → open product detail page
function buyNow(id) {
  window.location.href = `earingsubpage${id}.html`;
}

//  Open product details when clicking image
function openProduct(id) {
  window.location.href = `earingsubpage${id}.html`;
}
