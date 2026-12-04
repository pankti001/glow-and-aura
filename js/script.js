/* =====================================================================
   Glow & Aura — script.js
   All the interactive parts of the website, used by all three pages.

     1. Product data (the ten perfumes)
     2. Small helpers
     3. Header: mobile menu
     4. Collection: product cards and filters        (home page only)
     5. Product pop-up: gallery, size, quantity       (home page only)
     6. Shopping bag (saved in this browser)          (all pages)
     7. Forms: contact and newsletter checks          (where present)
     8. Scroll reveal and footer year
   ===================================================================== */


/* ---------------------------------------------------------------------
   1. PRODUCT DATA
   Every perfume is an object: { name, family, notes, images... }.
   The cards and pop-up use the 30 ml starting price for each perfume.
   Larger bottles add the same amount across the collection.
   --------------------------------------------------------------------- */
const SIZE_PRICE_ADJUSTMENTS = { 30: 0, 50: 300, 100: 500 };

const PRODUCTS = [
  { id: "velvet-rose", name: "Velvet Rose", startingPrice: 500, family: "floral", strength: "Eau de Parfum", badge: "Bestseller",
    notes: ["Pink pepper", "Velvet rose", "Soft musk"],
    description: "A soft, romantic rose warmed with a whisper of pink pepper and clean musk.",
    images: ["velvet-rose-porcelain.jpg", "velvet-rose-notes.jpg"] },
  { id: "peony-silk", name: "Peony Silk", startingPrice: 475, family: "floral", strength: "Eau de Toilette",
    notes: ["Pear", "Peony", "White musk"],
    description: "Light and airy: juicy pear and fresh peony on a silky musk base.",
    images: ["peony-silk-collection.jpg", "peony-silk-2.jpg"] },
  { id: "jasmine-moon", name: "Jasmine Moon", startingPrice: 525, family: "floral", strength: "Eau de Parfum", badge: "New",
    notes: ["Bergamot", "Night jasmine", "White musk"],
    description: "Night-blooming jasmine opened with bright bergamot. Luminous and calm.",
    images: ["jasmine-moon-collection.jpg", "jasmine-moon-2.jpg"] },
  { id: "cedar-whisper", name: "Cedar Whisper", startingPrice: 550, family: "woody", strength: "Eau de Parfum",
    notes: ["Juniper", "Dry cedar", "Vetiver"],
    description: "Crisp juniper over dry cedarwood and earthy vetiver. Quiet and grounding.",
    images: ["cedar-whisper-collection.jpg", "cedar-whisper-2.jpg"] },
  { id: "sandalwood-soul", name: "Sandalwood Soul", startingPrice: 600, family: "woody", strength: "Eau de Parfum",
    notes: ["Cardamom", "Sandalwood", "Tonka bean"],
    description: "Creamy sandalwood with a touch of cardamom and the soft sweetness of tonka.",
    images: ["sandalwood-soul-collection.jpg", "sandalwood-soul-notes.jpg"] },
  { id: "citrus-bloom", name: "Citrus Bloom", startingPrice: 450, family: "fresh", strength: "Eau de Toilette",
    notes: ["Mandarin", "Neroli", "Petitgrain"],
    description: "Sparkling mandarin and orange blossom: a bright, happy morning scent.",
    images: ["citrus-bloom-collection.jpg", "citrus-bloom-2.jpg"] },
  { id: "sea-salt-sage", name: "Sea Salt & Sage", startingPrice: 490, family: "fresh", strength: "Eau de Toilette", badge: "New",
    notes: ["Sea salt", "Clary sage", "Driftwood"],
    description: "Salty sea air and herbal sage over sun-bleached driftwood.",
    images: ["sea-salt-sage-collection.jpg", "sea-salt-sage-2.jpg"] },
  { id: "amber-nights", name: "Amber Nights", startingPrice: 650, family: "oriental", strength: "Eau de Parfum", badge: "Bestseller",
    notes: ["Black plum", "Damask rose", "Amber"],
    description: "Black plum and Damask rose settle into golden amber. Warm, lingering, made for evenings.",
    images: ["hero/amber-nights-ai.jpg", "amber-nights-notes.jpg"] },
  { id: "vanilla-smoke", name: "Vanilla Smoke", startingPrice: 575, family: "oriental", strength: "Eau de Parfum",
    notes: ["Cardamom", "Vanilla orchid", "Smoked woods"],
    description: "Soft vanilla orchid wrapped in gentle smoke and spice. Cosy, never sugary.",
    images: ["vanilla-smoke-collection.jpg", "vanilla-smoke-2.jpg"] },
  { id: "oud-aura", name: "Oud Aura", startingPrice: 700, family: "oriental", strength: "Extrait de Parfum",
    notes: ["Saffron", "Oud", "Smoked cedar"],
    description: "Our richest scent: saffron and precious oud over smoked cedar.",
    images: ["oud-aura-prism.jpg", "oud-aura-notes.jpg"] }
];

const FAMILY_NAMES = { floral: "Floral", woody: "Woody", fresh: "Fresh", oriental: "Oriental" };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;   // visitor wants less motion


/* ---------------------------------------------------------------------
   2. SMALL HELPERS
   --------------------------------------------------------------------- */
// Turns 4999 into "₹4,999" (Indian rupees, Indian digit grouping: 1,24,999)
const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
function money(amount) {
  return rupees.format(amount);
}

function bottlePrice(product, size) {
  return product.startingPrice + SIZE_PRICE_ADJUSTMENTS[size];
}

// Path to a product photo
function photo(file) {
  return "images/" + (file.includes("/") ? file : "perfumes/" + file);
}

// Finds a product by its id
function findProduct(id) {
  return PRODUCTS.find((product) => product.id === id);
}

// A small message at the bottom of the screen, e.g. "Added to your bag"
const toast = document.createElement("p");
toast.className = "toast";
toast.setAttribute("role", "status");
document.body.append(toast);
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-showing");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-showing"), 2600);
}


/* ---------------------------------------------------------------------
   3. HEADER: MOBILE MENU
   On small screens the links are hidden behind the menu button.
   We use a data-closed attribute (styled in CSS) to hide them.
   --------------------------------------------------------------------- */
const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const smallScreen = matchMedia("(max-width: 980px)");   // same width as the CSS rule

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  siteNav.toggleAttribute("data-closed", smallScreen.matches && !open);
}

if (menuButton && siteNav) {
  setMenu(false);
  smallScreen.addEventListener("change", () => setMenu(false));
  menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
  siteNav.addEventListener("click", (event) => {
    if (smallScreen.matches && event.target.closest("a")) requestAnimationFrame(() => setMenu(false));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuButton.focus();
    }
  });

  const sectionLinks = Array.from(siteNav.querySelectorAll('a[href^="#"]'));
  if (sectionLinks.length) {
    function updateCurrentSection() {
      const current = sectionLinks.find((link) => link.hash === location.hash) || sectionLinks[0];
      for (const link of sectionLinks) {
        if (link === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
    updateCurrentSection();
    window.addEventListener("hashchange", updateCurrentSection);
  }
}


/* ---------------------------------------------------------------------
   4. FEATURED PERFUMES AND COLLECTION
   --------------------------------------------------------------------- */
const heroVisual = document.querySelector(".hero-visual");
if (heroVisual) {
  const portraits = Array.from(heroVisual.querySelectorAll(".hero-slide"));
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0;
  let hovering = false;
  let timer;

  function advancePortrait() {
    portraits[index].classList.remove("is-current");
    portraits[index].setAttribute("aria-hidden", "true");
    index = (index + 1) % portraits.length;
    portraits[index].classList.add("is-current");
    portraits[index].removeAttribute("aria-hidden");
  }

  function syncRotation() {
    clearInterval(timer);
    if (portraits.length > 1 && !motion.matches && !hovering && !document.hidden) {
      timer = setInterval(advancePortrait, 8000);
    }
  }

  heroVisual.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") return;
    hovering = true;
    syncRotation();
  });
  heroVisual.addEventListener("pointerleave", () => {
    hovering = false;
    syncRotation();
  });
  motion.addEventListener("change", syncRotation);
  document.addEventListener("visibilitychange", syncRotation);
  syncRotation();
}

const grid = document.querySelector("#product-grid");

if (grid) {
  // Build one card per product. A template literal (`...`) lets us write HTML with ${values} inside.
  grid.innerHTML = PRODUCTS.map((product) => `
    <li class="product-card" data-family="${product.family}">
      <button class="product-open" type="button" data-id="${product.id}" aria-label="View ${product.name}" aria-describedby="notes-${product.id}">
        <span class="product-media">
          ${product.badge ? `<span class="badge">${product.badge}</span>` : ""}
          <img src="${photo(product.images[0])}" alt="${product.name}" width="800" height="1000" loading="lazy">
          <img class="hover-img" src="${photo(product.images[1])}" alt="" width="800" height="1000" loading="lazy">
          <span class="quick-view">View details</span>
        </span>
        <span class="product-info">
          <span class="product-meta">
            <span class="product-family">${FAMILY_NAMES[product.family]}</span>
            <span class="product-price">From ${money(bottlePrice(product, 30))}</span>
          </span>
          <span class="product-name">${product.name}</span>
          <span class="product-notes" id="notes-${product.id}">${product.notes.join(" · ")}</span>
        </span>
      </button>
    </li>`).join("");

  // Filters: show only the cards of one scent family
  const filterButtons = document.querySelectorAll(".filter");
  function applyFilter(family) {
    filterButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.filter === family)));
    grid.querySelectorAll(".product-card").forEach((card) => {
      card.classList.toggle("is-hidden", family !== "all" && card.dataset.family !== family);
    });
  }
  filterButtons.forEach((button) => button.addEventListener("click", () => applyFilter(button.dataset.filter)));

  // Scent-family cards: filter the collection, then scroll up to it
  document.querySelectorAll(".family").forEach((card) => {
    card.addEventListener("click", () => {
      applyFilter(card.dataset.family);
      document.querySelector("#collection").scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    });
  });

  // Clicking a card opens the pop-up
  grid.addEventListener("click", (event) => {
    const card = event.target.closest(".product-open");
    if (card) openProduct(findProduct(card.dataset.id));
  });
}


/* ---------------------------------------------------------------------
   5. PRODUCT POP-UP: GALLERY, SIZE AND QUANTITY
   --------------------------------------------------------------------- */
const dialog = document.querySelector("#product-dialog");
let current = null;     // the product shown in the pop-up
let quantity = 1;

function selectedSize() {
  return dialog.querySelector("input[name='size']:checked").value;
}

function updatePrice() {
  dialog.querySelector("#dialog-price").textContent = money(bottlePrice(current, selectedSize()) * quantity);
  dialog.querySelector("#dialog-qty").textContent = quantity;
}

function showImage(index) {
  const main = dialog.querySelector("#dialog-image");
  main.src = photo(current.images[index]);
  main.alt = current.name + (index === 0 ? "" : ", photo " + (index + 1));
  dialog.querySelectorAll("#dialog-thumbs button").forEach((thumb, i) => thumb.setAttribute("aria-pressed", String(i === index)));
}

function openProduct(product) {
  current = product;
  quantity = 1;
  dialog.querySelector("#dialog-family").textContent = FAMILY_NAMES[product.family];
  dialog.querySelector("#dialog-title").textContent = product.name;
  dialog.querySelector("#dialog-strength").textContent = product.strength;
  dialog.querySelector("#dialog-description").textContent = product.description;
  ["top", "heart", "base"].forEach((part, i) => { dialog.querySelector("#note-" + part).textContent = product.notes[i]; });
  dialog.querySelector("input[name='size'][value='50']").checked = true;

  // Gallery: one small button per photo
  dialog.querySelector("#dialog-thumbs").innerHTML = product.images.map((file, i) =>
    `<button type="button" data-index="${i}" aria-label="Show photo ${i + 1}"><img src="${photo(file)}" alt="" width="120" height="120"></button>`
  ).join("");
  showImage(0);
  updatePrice();
  dialog.showModal();
}

if (dialog) {
  dialog.querySelector("#dialog-thumbs").addEventListener("click", (event) => {
    const thumb = event.target.closest("button");
    if (thumb) showImage(Number(thumb.dataset.index));
  });
  dialog.querySelector("#dialog-sizes").addEventListener("change", updatePrice);
  dialog.querySelectorAll("[data-qty]").forEach((button) => {
    button.addEventListener("click", () => {
      quantity = Math.min(10, Math.max(1, quantity + Number(button.dataset.qty)));   // keep between 1 and 10
      updatePrice();
    });
  });
  dialog.querySelector("#add-to-bag").addEventListener("click", () => {
    addToBag(current.id, selectedSize(), quantity);
    dialog.close();
    showToast(current.name + " (" + selectedSize() + " ml) added to your bag");
  });
  // Clicking the dark area around the pop-up closes it
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
}


/* ---------------------------------------------------------------------
   6. SHOPPING BAG
   The bag is a list of { id, size, qty } saved in localStorage, the
   browser's small storage box, so it is still there on other pages and
   after a refresh. Nothing is ever sent or paid: this is a demo shop.
   --------------------------------------------------------------------- */
const BAG_KEY = "glow-aura-bag";
const DELIVERY_KEY = "glow-aura-delivery";

function readBag() {
  try { return JSON.parse(localStorage.getItem(BAG_KEY)) || []; }
  catch { return []; }
}
function saveBag(bag) {
  try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch { /* storage blocked: bag lasts for this page only */ }
  renderBag(bag);
}
function addToBag(id, size, qty) {
  const bag = readBag();
  const line = bag.find((item) => item.id === id && item.size === size);
  if (line) { line.qty += qty; } else { bag.push({ id, size, qty }); }
  saveBag(bag);
  bagCount.classList.remove("bump");
  void bagCount.offsetWidth;            // restart the little "bump" animation
  bagCount.classList.add("bump");
}

// The bag panel is created here, so it doesn't need to be copied into every page
const bagDialog = document.createElement("dialog");
bagDialog.className = "bag-dialog";
bagDialog.setAttribute("aria-labelledby", "bag-title");
bagDialog.innerHTML = `
  <form method="dialog"><button class="close-button" aria-label="Close bag">×</button></form>
  <div class="bag-head"><p class="eyebrow">Your selection</p><h2 id="bag-title">Your bag</h2></div>
  <div class="bag-body">
    <ul class="bag-items"></ul>
    <section class="bag-delivery" aria-labelledby="bag-delivery-title" hidden>
      <div class="bag-delivery-head">
        <div>
          <h3 id="bag-delivery-title">Delivery address</h3>
          <p class="bag-note bag-address-summary">Add your delivery details.</p>
        </div>
        <button class="btn btn-outline" type="button" data-toggle-delivery aria-expanded="false" aria-controls="bag-address-form">Add address</button>
      </div>
      <form class="bag-address-form" id="bag-address-form" aria-labelledby="bag-delivery-title" hidden>
        <p class="bag-note" id="bag-delivery-note">Demo only. Addresses are saved on this device.</p>
        <div class="bag-address-grid" aria-describedby="bag-delivery-note" role="group" aria-label="Recipient and address">
          <div class="field"><label for="bag-recipient">Full name</label><input id="bag-recipient" name="name" autocomplete="shipping name" required></div>
          <div class="field"><label for="bag-phone">Phone</label><input id="bag-phone" name="phone" type="tel" autocomplete="shipping tel" required></div>
          <div class="field field-wide"><label for="bag-line1">Address line 1</label><input id="bag-line1" name="line1" autocomplete="shipping address-line1" required></div>
          <div class="field field-wide"><label for="bag-line2">Address line 2 (optional)</label><input id="bag-line2" name="line2" autocomplete="shipping address-line2"></div>
          <div class="field"><label for="bag-city">City</label><input id="bag-city" name="city" autocomplete="shipping address-level2" required></div>
          <div class="field"><label for="bag-state">State or region</label><input id="bag-state" name="state" autocomplete="shipping address-level1" required></div>
          <div class="field"><label for="bag-postal">PIN or postal code</label><input id="bag-postal" name="postal" autocomplete="shipping postal-code" required></div>
          <div class="field"><label for="bag-country">Country</label><input id="bag-country" name="country" autocomplete="shipping country-name" required></div>
        </div>
        <div class="bag-delivery-actions">
          <button class="btn btn-primary" type="submit">Save address</button>
          <button class="btn btn-outline" type="button" data-clear-delivery hidden>Clear saved address</button>
        </div>
      </form>
      <p class="form-status" role="status"></p>
    </section>
  </div>
  <div class="bag-foot">
    <p class="bag-total"><span>Subtotal</span><span class="bag-subtotal">₹0</span></p>
    <p class="bag-note">Demo bag. No orders or payments are processed.</p>
    <a class="btn btn-outline btn-block" href="index.html#collection">Continue shopping</a>
  </div>`;
document.body.append(bagDialog);

const bagButton = document.querySelector(".bag-button");
const bagCount = document.querySelector(".bag-count");
const bagDelivery = bagDialog.querySelector(".bag-delivery");

function renderBag(bag = readBag()) {
  const count = bag.reduce((sum, item) => sum + item.qty, 0);
  bagCount.textContent = count;
  bagButton.setAttribute("aria-label", "Shopping bag, " + count + (count === 1 ? " item" : " items"));

  const list = bagDialog.querySelector(".bag-items");
  bagDelivery.hidden = bag.length === 0;
  if (bag.length === 0) {
    list.innerHTML = `<li class="bag-empty">Your bag is empty. Find a scent you love.</li>`;
  } else {
    list.innerHTML = bag.map((item, index) => {
      const product = findProduct(item.id);
      return `<li class="bag-item">
        <img src="${photo(product.images[0])}" alt="" width="80" height="100">
        <div><h3>${product.name}</h3><p>${item.size} ml &middot; Qty ${item.qty}</p>
          <button class="remove" type="button" data-index="${index}">Remove</button></div>
        <p>${money(bottlePrice(product, item.size) * item.qty)}</p>
      </li>`;
    }).join("");
  }
  const subtotal = bag.reduce((sum, item) => sum + bottlePrice(findProduct(item.id), item.size) * item.qty, 0);
  bagDialog.querySelector(".bag-subtotal").textContent = money(subtotal);
}

if (bagButton) {
  bagButton.addEventListener("click", () => bagDialog.showModal());
  bagDialog.addEventListener("click", (event) => {
    if (event.target === bagDialog) bagDialog.close();
    const remove = event.target.closest(".remove");
    if (remove) {
      const bag = readBag();
      bag.splice(Number(remove.dataset.index), 1);     // take that line out of the list
      saveBag(bag);
    }
  });

  const deliveryForm = bagDelivery.querySelector(".bag-address-form");
  const deliveryFields = Array.from(deliveryForm.querySelectorAll("input"));
  const deliveryStatus = bagDelivery.querySelector("[role='status']");
  const clearDelivery = bagDelivery.querySelector("[data-clear-delivery]");
  const toggleDelivery = bagDelivery.querySelector("[data-toggle-delivery]");
  const addressSummary = bagDelivery.querySelector(".bag-address-summary");
  let savedDelivery = null;
  try {
    savedDelivery = JSON.parse(localStorage.getItem(DELIVERY_KEY));
  } catch { /* The form can still be filled out when storage is unavailable. */ }

  function showAddressForm(open) {
    deliveryForm.hidden = !open;
    toggleDelivery.setAttribute("aria-expanded", String(open));
    toggleDelivery.textContent = open ? "Cancel" : savedDelivery ? "Edit address" : "Add address";
    clearDelivery.hidden = !savedDelivery;
    addressSummary.textContent = savedDelivery
      ? [savedDelivery.name, savedDelivery.line1, savedDelivery.line2, savedDelivery.city, savedDelivery.state, savedDelivery.postal, savedDelivery.country]
          .filter(Boolean).join(", ")
      : "Add your delivery details.";
  }

  showAddressForm(false);
  toggleDelivery.addEventListener("click", () => {
    const open = deliveryForm.hidden;
    deliveryStatus.textContent = "";
    showAddressForm(open);
    if (open) {
      for (const field of deliveryFields) field.value = savedDelivery?.[field.name] || "";
      deliveryFields[0].focus();
    }
  });
  bagDialog.addEventListener("close", () => showAddressForm(false));
  deliveryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    for (const field of deliveryFields) field.value = field.value.trim();
    if (!deliveryForm.reportValidity()) return;
    try {
      const address = Object.fromEntries(new FormData(deliveryForm));
      localStorage.setItem(DELIVERY_KEY, JSON.stringify(address));
      savedDelivery = address;
      showAddressForm(false);
      toggleDelivery.focus();
      deliveryStatus.textContent = "Delivery address saved on this device.";
    } catch {
      deliveryStatus.textContent = "This browser could not save your address.";
    }
  });
  clearDelivery.addEventListener("click", () => {
    try {
      localStorage.removeItem(DELIVERY_KEY);
      savedDelivery = null;
      deliveryForm.reset();
      showAddressForm(true);
      deliveryFields[0].focus();
      deliveryStatus.textContent = "Saved address cleared.";
    } catch {
      deliveryStatus.textContent = "This browser could not clear your saved address.";
    }
  });
  deliveryForm.addEventListener("input", () => { deliveryStatus.textContent = ""; });
  renderBag();
}


/* ---------------------------------------------------------------------
   7. FORMS: CONTACT AND NEWSLETTER
   checkField() returns a friendly message, or "" when the field is fine.
   --------------------------------------------------------------------- */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;   // something@something.something

function checkField(field) {
  const value = field.value.trim();
  const label = field.labels[0] ? field.labels[0].textContent.toLowerCase() : "this field";
  if (field.required && value === "") return "Please fill in your " + label + ".";
  if (field.type === "email" && !EMAIL_PATTERN.test(value)) return "Please enter a valid email, like name@example.com.";
  if (field.minLength > 0 && value.length < field.minLength) return "Please write at least " + field.minLength + " characters.";
  return "";
}

// Shows (or clears) the message under one field; returns true when the field is fine
function showFieldError(field) {
  const message = checkField(field);
  const box = document.getElementById(field.id + "-error");
  if (box) box.textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

document.querySelectorAll("form[data-form]").forEach((form) => {
  const fields = Array.from(form.querySelectorAll("input, textarea"));
  const status = form.parentElement.querySelector(".form-status") || form.querySelector(".form-status");

  // Re-check a field as soon as the visitor fixes it
  fields.forEach((field) => field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") showFieldError(field);
  }));

  form.addEventListener("submit", (event) => {
    event.preventDefault();                               // stay on the page
    const results = fields.map(showFieldError);
    const firstProblem = fields[results.indexOf(false)];

    if (firstProblem) {
      // The newsletter has no space under its field, so its message goes in the status line
      status.textContent = form.dataset.form === "newsletter" ? checkField(firstProblem) : "";
      firstProblem.focus();
      return;
    }

    // Everything is fine: keep a copy in this browser (demo only) and say thank you
    const entry = Object.fromEntries(new FormData(form));
    try {
      const key = "glow-aura-" + form.dataset.form;
      const saved = JSON.parse(localStorage.getItem(key) || "[]");
      localStorage.setItem(key, JSON.stringify([...saved, { ...entry, date: new Date().toISOString() }]));
    } catch { /* storage blocked: we can still say thank you */ }

    status.textContent = form.dataset.form === "newsletter"
      ? "Thank you! You're on the list (demo only, no emails are sent)."
      : "Thank you, " + entry.name.trim() + "! Your message has been saved in this browser. (Demo only: nothing is sent.)";
    form.reset();
    fields.forEach((field) => field.removeAttribute("aria-invalid"));
  });
});


/* ---------------------------------------------------------------------
   8. SCROLL REVEAL AND FOOTER YEAR
   An IntersectionObserver tells us when something scrolls into view;
   we then add "is-visible" and CSS fades it in.
   --------------------------------------------------------------------- */
const revealTargets = document.querySelectorAll(
  ".section-heading, .product-card, .family-grid > li, .split > *, .promise, .review, " +
  ".mission-card, .contact-card, .newsletter .container, .cta .container, .footer-grid > *"
);

if (!calm && "IntersectionObserver" in window) {
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        watcher.unobserve(entry.target);                 // animate only once
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => {
    const position = Array.from(element.parentElement.children).indexOf(element) % 5;
    element.style.setProperty("--delay", position * 0.08 + "s");   // cards in a row arrive one by one
    element.classList.add("reveal");
    watcher.observe(element);
  });
}

document.querySelectorAll(".year").forEach((span) => { span.textContent = new Date().getFullYear(); });
