/* cart-system.js - SANA CART (Unified) */

const CART_KEY = "sana_cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

// يحول "80 ريال" أو "80" إلى رقم 80
function toNumberPrice(price) {
  if (typeof price === "number") return price;
  if (price == null) return 0;
  const cleaned = String(price).replace(/[^\d.]/g, ""); // يشيل "ريال" وغيره
  const n = parseFloat(cleaned);
  return Number.isFinite(n) ? n : 0;
}

// يحسب عدد القطع (الكمية)
function cartCount(cart) {
  return cart.reduce((sum, item) => sum + (item.qty || 0), 0);
}

// تحدث شارة السلة في النافبار (cartBadge)
function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;

  const cart = getCart();
  const count = cartCount(cart);

  if (count > 0) {
    badge.style.display = "inline-flex";
    badge.textContent = count;
  } else {
    badge.style.display = "none";
    badge.textContent = "0";
  }
}

// الدالة اللي تستدعيها الأزرار
function addToCart(name, brand, price, img) {
  const cart = getCart();

  const item = {
    name: name ?? "منتج",
    brand: brand ?? "",
    price: toNumberPrice(price),
    img: img ?? "",
    qty: 1
  };

  // دمج نفس المنتج (بنفس الاسم + الصورة)
  const idx = cart.findIndex(x => x.name === item.name && x.img === item.img);
  if (idx >= 0) cart[idx].qty += 1;
  else cart.push(item);

  saveCart(cart);

  // إشعار بسيط
  try {
    alert("تمت الإضافة للسلة ✅");
  } catch (e) {}
}

// أول ما الصفحة تفتح حدث الشارة
document.addEventListener("DOMContentLoaded", updateCartBadge);