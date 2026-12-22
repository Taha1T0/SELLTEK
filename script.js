
let cart = [];
let testCode = "";

function addToCart(productName) {
  cart.push(productName);
  updateCart();
  alert(productName + " به سبد خرید اضافه شد!");
}

function updateCart() {
  const count = document.getElementById("cart-count");

  if (count) {
    count.textContent = cart.length.toLocaleString("fa-IR");
  }
}

function showCart() {
  if (cart.length === 0) {
    alert("سبد خرید شما خالی است!");
    return;
  }

  let message = "محصولات سبد خرید:\n\n";

  cart.forEach((product, index) => {
    message += (index + 1) + ". " + product + "\n";
  });

  alert(message);
}

// باز کردن پنجره ورود
function showLogin() {
  document.getElementById("login-modal").style.display = "flex";
}

// بستن پنجره ورود
function closeLogin() {
  document.getElementById("login-modal").style.display = "none";
}

// ارسال کد آزمایشی
function sendCode() {
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("login-message");
  const codeInput = document.getElementById("verify-code");
  const verifyButton = document.getElementById("verify-btn");

  if (!/^9\d{9}$/.test(phone)) {
    message.textContent = "شماره موبایل معتبر وارد کن.";
    return;
  }

  testCode = String(Math.floor(100000 + Math.random() * 900000));

  codeInput.style.display = "block";
  verifyButton.style.display = "block";

  message.textContent = "کد آزمایشی ورود: " + testCode;
}

// تأیید کد و ورود
function verifyCode() {
  const enteredCode =
    document.getElementById("verify-code").value.trim();

  const message = document.getElementById("login-message");

  if (enteredCode === testCode && testCode !== "") {
    localStorage.setItem("takin_logged_in", "true");
    message.textContent = "ورود موفق بود!";
    window.location.href = "dashboard.html";
  } else {
    message.textContent = "کد اشتباه است. کد نمایش داده شده را دقیق وارد کن.";
  }
}
function searchProducts() {
  const input = document.getElementById("searchInput");
  const query = input.value.trim().toLowerCase();

  const products = document.querySelectorAll(
    "#products .product, #seller-products-list .product"
  );

  products.forEach(product => {
    const text = product.textContent.toLowerCase();

    product.style.display =
      text.includes(query) ? "block" : "none";
  });
}

// جست‌وجوی زنده هنگام تایپ
document.addEventListener("DOMContentLoaded", function() {
  const input = document.getElementById("searchInput");

  if (input) {
    input.addEventListener("input", searchProducts);
  }
});