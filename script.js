
import { account } from "./src/appwrite.js";
import { ID } from "appwrite";

let cart = [];

function showLogin() {
  document.getElementById("login-modal").style.display = "flex";
}

function closeLogin() {
  document.getElementById("login-modal").style.display = "none";
}

async function registerUser() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || password.length < 8) {
    document.getElementById("login-message").textContent =
      "ایمیل را وارد کن و رمز عبور حداقل ۸ کاراکتری انتخاب کن.";
    return;
  }

  try {
    document.getElementById("login-message").textContent =
      "در حال ساخت حساب...";

    await account.create({
      userId: ID.unique(),
      email,
      password
    });

    await account.createEmailPasswordSession({
      email,
      password
    });

    document.getElementById("login-modal").style.display = "none";
    document.getElementById("profile-modal").style.display = "flex";

  } catch (error) {
    document.getElementById("login-message").textContent =
      "خطا: " + error.message;
  }
}

async function loginUser() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  try {
    document.getElementById("login-message").textContent =
      "در حال ورود...";

    await account.createEmailPasswordSession({
      email,
      password
    });

    const prefs = await account.getPrefs();

    document.getElementById("login-modal").style.display = "none";

    if (prefs.profileComplete === true) {
      window.location.href = "dashboard.html";
    } else {
      document.getElementById("profile-modal").style.display = "flex";
    }

  } catch (error) {
    document.getElementById("login-message").textContent =
      "خطا: " + error.message;
  }
}

async function saveProfile() {
  const firstName = document.getElementById("first-name").value.trim();
  const lastName = document.getElementById("last-name").value.trim();

  if (!firstName || !lastName) {
    document.getElementById("profile-message").textContent =
      "نام و نام خانوادگی را وارد کن.";
    return;
  }

  try {
    await account.updateName({
      name: firstName + " " + lastName
    });

    await account.updatePrefs({
      firstName,
      lastName,
      profileComplete: true
    });

    window.location.href = "dashboard.html";

  } catch (error) {
    document.getElementById("profile-message").textContent =
      "خطا: " + error.message;
  }
}

async function goToDashboard() {
  try {
    await account.get();
    const prefs = await account.getPrefs();

    if (prefs.profileComplete === true) {
      window.location.href = "dashboard.html";
    } else {
      document.getElementById("profile-modal").style.display = "flex";
    }
  } catch {
    showLogin();
  }
}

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

  alert("محصولات سبد خرید:\n\n" + cart.join("\n"));
}

function searchProducts() {
  const input = document.getElementById("searchInput");
  if (!input) return;

  const query = input.value.trim().toLowerCase();

  document.querySelectorAll(
    "#products .product, #seller-products-list .product"
  ).forEach(product => {
    product.style.display =
      product.textContent.toLowerCase().includes(query)
        ? "block"
        : "none";
  });
}

window.showLogin = showLogin;
window.closeLogin = closeLogin;
window.registerUser = registerUser;
window.loginUser = loginUser;
window.saveProfile = saveProfile;
window.goToDashboard = goToDashboard;
window.addToCart = addToCart;
window.showCart = showCart;
window.searchProducts = searchProducts;

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("searchInput");
  if (input) input.addEventListener("input", searchProducts);
});

console.log("SELLTEK AUTH READY");
