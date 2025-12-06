
const hoverSound = new Audio('shoes/lightning sound effect.mp3');
const clickSound = new Audio('shoes/lightning sound effect.mp3');
const lightningSound = new Audio('shoes/lightning sound effect.mp3');

hoverSound.volume = 0.2;
clickSound.volume = 0.3;
lightningSound.volume = 0.5;

// Browser sound unlock
let audioUnlocked = false;
document.addEventListener("click", () => {
  if (audioUnlocked) return;

  hoverSound.play().catch(()=>{});
  clickSound.play().catch(()=>{});
  lightningSound.play().catch(()=>{});

  hoverSound.pause();
  clickSound.pause();
  lightningSound.pause();

  audioUnlocked = true;
}, { once: true });



const endpoint = "https://sheetdb.io/api/v1/hj1w5qtjfv71h";
let cart = [];

window.onload = () => {
  loadProducts();
  addButtonHoverSounds();
  startRandomLightning();
};

async function loadProducts() {
  try {
    const res = await fetch(endpoint);
    const data = await res.json();
    const grid = document.getElementById("productGrid");
    grid.innerHTML = "";

    if (!data.length) {
      grid.innerHTML = "<p style='color:red'>⚠ No products found. Check SheetDB.</p>";
      return;
    }

    data.forEach(item => {
      if (!item.PRODUCTNAME || item.VISIBLE.toUpperCase() !== "TRUE") return;

      const card = document.createElement("div");
      card.className = "product-card";
      card.dataset.brand = item.BRAND;

      card.innerHTML = `
        <img src="shoes/${item.PRODUCTNAME}.jpg">
        <p>${item.PRODUCTNAME}</p>
        <p>₱${item.PRICE}</p>
        <span>Stock: ${item.STOCK}</span>
      `;

      card.addEventListener("mouseenter", () => hoverSound.play());

      card.addEventListener("click", () => {
        clickSound.play();
        showClickLightning();
        addToCart(item.PRODUCTNAME);
        alert(`${item.PRODUCTNAME} added to cart`);
      });

      grid.appendChild(card);
    });

  } catch (err) {
    document.getElementById("productGrid").innerHTML =
      "<p style='color:red'>⚠ Failed to connect to SheetDB. Enable CORS.</p>";
  }
}



function addToCart(item) {
  cart.push(item);
  updateCartDisplay();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartDisplay();
}

function updateCartDisplay() {
  document.getElementById("cartCount").textContent = cart.length;

  const list = document.getElementById("cartItems");
  list.innerHTML = "";
  cart.forEach((item, i) => {
    list.innerHTML += `
      <div class="cart-item">
        ${item}
        <button class="remove-btn" onclick="removeFromCart(${i})">X</button>
      </div>
    `;
  });
}

function openCart() { document.getElementById("cartPopup").style.display = "flex"; }
function closeCart() { document.getElementById("cartPopup").style.display = "none"; }



function filterBrand(brand) {
  document.querySelectorAll(".product-card").forEach(card => {
    card.style.display = (brand === "All" || card.dataset.brand === brand) ? "block" : "none";
  });
}



function showClickLightning() {
  const flash = document.createElement("div");
  flash.className = "click-lightning";
  document.body.appendChild(flash);
  setTimeout(() => flash.remove(), 500);
}

function startRandomLightning() {
  const flash = document.querySelector(".random-lightning");

  setInterval(() => {
    const chance = Math.random();

    if (chance < 0.4 && audioUnlocked) {
      lightningSound.play();
    }

    flash.style.opacity = chance < 0.4 ? Math.random() * 0.5 : 0;
    setTimeout(() => flash.style.opacity = 0, 150);
  }, Math.random() * 2000 + 1500);
}



function addButtonHoverSounds() {
  document.querySelectorAll(".brand-btn img").forEach(img => {
    img.addEventListener("mouseenter", () => hoverSound.play());
  });
}
