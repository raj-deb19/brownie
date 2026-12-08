// ===== Settings: change these two lines =====
var WHATSAPP_NUMBER = "919101375280";   // country code + number, no + or spaces
var PRICE_PER_BOX = 549;                // price of one box of 8 brownies (SAMPLE, change this)
var FREE_DELIVERY_ABOVE = 699;
var BUSINESS_NAME = "The Brownie Batch";

function waLink(message) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}

// Mobile menu
var menuBtn = document.getElementById("menu-btn");
if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    document.getElementById("nav-list").classList.toggle("open");
  });
}

// Show the price everywhere
document.querySelectorAll(".price-box").forEach(function (el) {
  el.textContent = "Rs. " + PRICE_PER_BOX;
});
document.querySelectorAll(".free-above").forEach(function (el) {
  el.textContent = "Rs. " + FREE_DELIVERY_ABOVE;
});

// WhatsApp links
document.querySelectorAll(".wa-link").forEach(function (el) {
  el.href = waLink("Hi! I would like to order brownies from " + BUSINESS_NAME + ".");
  el.target = "_blank";
});

// If a photo is missing, show a placeholder box instead
document.querySelectorAll("img.photo").forEach(function (img) {
  img.addEventListener("error", function () {
    var box = document.createElement("div");
    box.className = "photo-box";
    box.textContent = "Photo coming soon: " + img.alt;
    img.replaceWith(box);
  });
});

// Order form
var form = document.getElementById("order-form");
if (form) {
  var qty = document.getElementById("qty");
  var totalText = document.getElementById("total-text");

  function updateTotal() {
    var q = parseInt(qty.value) || 0;
    var total = q * PRICE_PER_BOX;
    var msg = "Total: Rs. " + total + " (" + q + " box" + (q === 1 ? "" : "es") + " of 8 brownies). ";
    if (total >= FREE_DELIVERY_ABOVE) {
      msg += "Delivery in Kanpur is free!";
    } else {
      msg += "Add Rs. " + (FREE_DELIVERY_ABOVE - total) + " more for free delivery. Otherwise delivery charges apply.";
    }
    totalText.textContent = msg;
  }
  qty.addEventListener("input", updateTotal);
  updateTotal();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;
    var text = "Hello " + BUSINESS_NAME + "! I would like to place an order.\n" +
      "Name: " + f.name.value + "\n" +
      "Boxes (8 brownies each): " + f.qty.value + "\n" +
      "Occasion: " + f.occasion.value + "\n" +
      "Needed on: " + f.date.value + "\n" +
      "Delivery address (Kanpur): " + f.address.value + "\n" +
      "Notes: " + (f.notes.value || "None");
    window.open(waLink(text), "_blank");
  });
}

// Footer year
var yr = document.getElementById("year");
if (yr) { yr.textContent = new Date().getFullYear(); }
