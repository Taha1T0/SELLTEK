
const form = document.getElementById("listing-form");
const formSection = document.getElementById("ad-form");

let ads = [];

try {
  ads = JSON.parse(localStorage.getItem("takin_ads") || "[]");
  if (!Array.isArray(ads)) ads = [];
} catch {
  ads = [];
}

// نمایش فرم ثبت آگهی
function showAdForm() {
  formSection.style.display = "block";
  formSection.scrollIntoView({ behavior: "smooth" });
}

// تبدیل عکس به داده قابل ذخیره
function readImage(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      resolve("");
      return;
    }

    if (!file.type.startsWith("image/")) {
      reject("فقط فایل تصویری انتخاب کن.");
      return;
    }

    if (file.size > 500 * 1024) {
      reject("حجم عکس باید کمتر از ۵۰۰ کیلوبایت باشد.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject("خواندن عکس ناموفق بود.");

    reader.readAsDataURL(file);
  });
}

// ساخت کارت آگهی
function renderAds() {
  let area = document.getElementById("my-ads");

  if (!area) {
    area = document.createElement("section");
    area.id = "my-ads";
    area.style.marginTop = "40px";
    document.querySelector("main").appendChild(area);
  }

  area.replaceChildren();

  const heading = document.createElement("h2");
  heading.textContent = "آگهی‌های من";
  area.appendChild(heading);

  const emptyCard = document.querySelector(".products .product");

  if (emptyCard) {
    emptyCard.style.display = ads.length ? "none" : "block";
  }

  if (ads.length === 0) return;

  const grid = document.createElement("div");
  grid.className = "products";

  ads.forEach((ad) => {
    const card = document.createElement("article");
    card.className = "product";

    if (ad.image) {
      const img = document.createElement("img");
      img.src = ad.image;
      img.alt = ad.title;
      img.style.width = "100%";
      img.style.borderRadius = "12px";
      card.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "product-image";
      placeholder.textContent = "📦";
      card.appendChild(placeholder);
    }

    const title = document.createElement("h3");
    title.textContent = ad.title;

    const category = document.createElement("p");
    category.textContent = "دسته‌بندی: " + ad.category;

    const price = document.createElement("p");
    price.textContent =
      Number(ad.price).toLocaleString("fa-IR") + " تومان";

    const description = document.createElement("p");
    description.textContent = ad.description;

    const remove = document.createElement("button");
    remove.textContent = "حذف آگهی";
    remove.onclick = () => deleteAd(ad.id);

    card.append(title, category, price, description, remove);
    grid.appendChild(card);
  });

  area.appendChild(grid);
}

// ثبت آگهی جدید
form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const title = document.getElementById("ad-title").value.trim();
  const category = document.getElementById("ad-category").value;
  const price = document.getElementById("ad-price").value;
  const description =
    document.getElementById("ad-description").value.trim();

  const imageFile = document.getElementById("ad-image").files[0];

  try {
    const image = await readImage(imageFile);

    const ad = {
      id: Date.now(),
      title,
      category,
      price,
      description,
      image
    };

    ads.push(ad);

    try {
      localStorage.setItem("takin_ads", JSON.stringify(ads));
    } catch {
      ads.pop();
      alert("فضای ذخیره‌سازی پر شده است. عکس کوچک‌تری انتخاب کن.");
      return;
    }

    form.reset();
    formSection.style.display = "none";

    renderAds();

    alert("آگهی با موفقیت ثبت شد!");
  } catch (error) {
    alert(error);
  }
});

// حذف آگهی
function deleteAd(id) {
  if (!confirm("از حذف این آگهی مطمئنی؟")) return;

  ads = ads.filter(ad => ad.id !== id);

  try {
    localStorage.setItem("takin_ads", JSON.stringify(ads));
    renderAds();
  } catch {
    alert("ذخیره تغییرات انجام نشد.");
  }
}

renderAds();
