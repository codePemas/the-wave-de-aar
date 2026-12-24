// Replace with Tshepo's confirmed WhatsApp number once verified (no + or spaces)
const VENUE_WHATSAPP = "27783580179";
const VENUE_COORDS = { lat: -30.671667, lng: 24.026389 };

const events = [
  {
    id: 1,
    date: "FRI · 26 DEC",
    title: "De Aar Nightwave Sessions",
    lineup: "Resident DJs & Local Guests · Amapiano / Deep House",
    category: "night",
    entry: "Free before 21:00",
  },
  {
    id: 2,
    date: "SAT · 27 DEC",
    title: "Main Stage Saturday Live",
    lineup: "Full Sound System · Guest Performers · Late Set",
    category: "live",
    entry: "R50 Door",
  },
  {
    id: 3,
    date: "SUN · 28 DEC",
    title: "Sunday Courtyard & Car Wash Chill",
    lineup: "Soulful House · Lebo's Specials · Secured Parking",
    category: "live",
    entry: "Free Entry",
  },
  {
    id: 4,
    date: "THU · 31 DEC",
    title: "New Year's Eve Countdown",
    lineup: "Extended DJ Lineup · Full Courtyard Takeover",
    category: "night",
    entry: "R80 Door",
  },
];

const menuItems = [
  {
    id: "m1",
    name: "Hake & Chips Combo",
    desc: "Crispy battered hake fillet with golden cut slap chips.",
    price: 75,
  },
  {
    id: "m2",
    name: "Full Fish & Chips Platter",
    desc: "Two fillets, large chips, tartar sauce & seasoning.",
    price: 135,
  },
  {
    id: "m3",
    name: "Loaded Kota / Gatsby",
    desc: "Fresh roll packed with chips, polony, cheese & house sauce.",
    price: 65,
  },
  {
    id: "m4",
    name: "Russian & Chips Box",
    desc: "Spiced grilled russian sliced over crispy salted chips.",
    price: 55,
  },
  {
    id: "m5",
    name: "Wings & Chips (6 pcs)",
    desc: "Basted chicken wings served hot with a side of chips.",
    price: 85,
  },
  {
    id: "m6",
    name: "Large Slap Chips",
    desc: "Classic crispy chips with vinegar or spice salt.",
    price: 35,
  },
];

let cart = [];
let selectedEventTitle = "";

// Render Events
function renderEvents(filter = "all") {
  const list = document.getElementById("events-list");
  const filtered = filter === "all" ? events : events.filter((e) => e.category === filter);

  list.innerHTML = filtered
    .map(
      (ev) => `
      <div class="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-start md:items-center group">
        <div class="md:col-span-3 text-xs uppercase tracking-[0.18em] text-amber font-medium">
          ${ev.date}
        </div>
        <div class="md:col-span-5">
          <h3 class="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-crimson transition-colors">
            ${ev.title}
          </h3>
          <p class="text-sm text-zinc-400 mt-1">${ev.lineup}</p>
        </div>
        <div class="md:col-span-2 text-xs uppercase tracking-[0.14em] text-zinc-300">
          ${ev.entry}
        </div>
        <div class="md:col-span-2 md:text-right pt-1 md:pt-0">
          <button
            type="button"
            onclick="openRsvp('${ev.title.replace(/'/g, "\\'")}')"
            class="w-full md:w-auto min-h-[44px] px-5 py-2.5 border border-white/20 text-xs uppercase tracking-[0.14em] text-white hover:bg-crimson hover:border-crimson transition-colors"
          >
            RSVP
          </button>
        </div>
      </div>
    `
    )
    .join("");
}

// Render Menu
function renderMenu() {
  const list = document.getElementById("menu-list");
  list.innerHTML = menuItems
    .map(
      (item) => `
      <div class="py-5 sm:py-6 flex items-center justify-between gap-4 sm:gap-6">
        <div class="min-w-0">
          <h3 class="font-display font-bold text-base sm:text-lg text-white">${item.name}</h3>
          <p class="text-xs sm:text-sm text-zinc-400 mt-1">${item.desc}</p>
        </div>
        <div class="flex items-center gap-3 sm:gap-4 shrink-0">
          <span class="font-display font-bold text-sm sm:text-base text-white">R${item.price}</span>
          <button
            type="button"
            onclick="addToCart('${item.id}')"
            class="w-11 h-11 border border-white/20 flex items-center justify-center text-white hover:bg-amber hover:text-obsidian hover:border-amber transition-colors"
            aria-label="Add ${item.name}"
          >
            <i data-lucide="plus" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
  lucide.createIcons();
}

// Cart Functions
function addToCart(id) {
  const item = menuItems.find((m) => m.id === id);
  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  updateCartUI();
  toggleCart(true);
}

function updateQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((c) => c.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const mobileCountEl = document.getElementById("mobile-cart-count");
  const itemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  countEl.textContent = totalQty;
  if (mobileCountEl) mobileCountEl.textContent = totalQty;
  totalEl.textContent = `R${totalPrice}`;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="text-sm text-zinc-500">Your order bag is empty. Add items from Lebo's Fish &amp; Chips to get started.</p>`;
    return;
  }

  itemsEl.innerHTML = cart
    .map(
      (i) => `
      <div class="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div class="min-w-0">
          <p class="text-sm font-medium text-white truncate">${i.name}</p>
          <p class="text-xs text-zinc-400">R${i.price} each</p>
        </div>
        <div class="flex items-center gap-2.5 shrink-0">
          <button type="button" onclick="updateQty('${i.id}', -1)" class="w-9 h-9 border border-white/20 text-white hover:border-white">-</button>
          <span class="text-sm text-white w-5 text-center">${i.qty}</span>
          <button type="button" onclick="updateQty('${i.id}', 1)" class="w-9 h-9 border border-white/20 text-white hover:border-white">+</button>
        </div>
      </div>
    `
    )
    .join("");
}

function toggleCart(open) {
  const drawer = document.getElementById("cart-drawer");
  const backdrop = document.getElementById("cart-backdrop");
  if (open) {
    drawer.classList.remove("translate-x-full");
    backdrop.classList.remove("hidden");
  } else {
    drawer.classList.add("translate-x-full");
    backdrop.classList.add("hidden");
  }
}

// RSVP Modal
function openRsvp(title) {
  selectedEventTitle = title;
  document.getElementById("rsvp-event-title").textContent = title;
  const modal = document.getElementById("rsvp-modal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeRsvp() {
  const modal = document.getElementById("rsvp-modal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

// Mobile Navigation Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileNav = document.getElementById("mobile-nav");

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = !mobileNav.classList.contains("hidden");
    mobileNav.classList.toggle("hidden", isOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.add("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Event Listeners
document.getElementById("open-cart-btn").addEventListener("click", () => toggleCart(true));
document.getElementById("mobile-open-cart-btn").addEventListener("click", () => toggleCart(true));
document.getElementById("close-cart-btn").addEventListener("click", () => toggleCart(false));
document.getElementById("cart-backdrop").addEventListener("click", () => toggleCart(false));
document.getElementById("close-rsvp-btn").addEventListener("click", closeRsvp);

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderEvents(btn.dataset.filter);
  });
});

document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) return;
  const lines = cart.map((i) => `• ${i.qty}x ${i.name} (R${i.price * i.qty})`).join("%0A");
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const text = `Hi The Wave / Lebo's Fish & Chips, I'd like to place a pre-order:%0A${lines}%0A%0ATotal: R${total}`;
  window.open(`https://wa.me/${VENUE_WHATSAPP}?text=${text}`, "_blank");
});

document.getElementById("rsvp-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("rsvp-name").value;
  const guests = document.getElementById("rsvp-guests").value;
  const text = `Hi The Wave De Aar, please RSVP me for ${selectedEventTitle}.%0AName: ${name}%0AGuests: ${guests}`;
  window.open(`https://wa.me/${VENUE_WHATSAPP}?text=${text}`, "_blank");
  closeRsvp();
});

document.getElementById("inquiry-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const text = `Hi The Wave De Aar,%0AName: ${data.get("name")}%0APhone: ${data.get("phone")}%0ATopic: ${data.get("topic")}%0AMessage: ${data.get("message")}`;
  window.open(`https://wa.me/${VENUE_WHATSAPP}?text=${text}`, "_blank");
});

// Video Reel Carousel Controls
const videoReel = document.getElementById("video-reel");
const reelPrev = document.getElementById("reel-prev");
const reelNext = document.getElementById("reel-next");

if (videoReel && reelPrev && reelNext) {
  const scrollStep = () => {
    const firstCard = videoReel.querySelector(".reel-card");
    return firstCard ? firstCard.getBoundingClientRect().width + 20 : 340;
  };

  reelPrev.addEventListener("click", () => {
    videoReel.scrollBy({ left: -scrollStep(), behavior: "smooth" });
  });

  reelNext.addEventListener("click", () => {
    videoReel.scrollBy({ left: scrollStep(), behavior: "smooth" });
  });
}

// Per-card mute / unmute toggle
document.querySelectorAll(".reel-mute-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const video = btn.closest("div")?.querySelector("video");
    if (!video) return;
    video.muted = !video.muted;
    btn.innerHTML = video.muted
      ? '<i data-lucide="volume-x" class="w-4 h-4"></i>'
      : '<i data-lucide="volume-2" class="w-4 h-4"></i>';
    lucide.createIcons();
  });
});

// Initialize
renderEvents();
renderMenu();
updateCartUI();
lucide.createIcons();