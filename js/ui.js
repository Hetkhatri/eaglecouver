// Shared UI: layout (header/footer), toasts, navbar interactions, query helpers
(function () {
  // Detect if we're in a page file or root
  const isInPages = window.location.pathname.includes("/pages/");
  const pagePrefix = isInPages ? "" : "pages/";
  const rootPrefix = isInPages ? "../" : "";

  const NAV = [
    { href: pagePrefix + "shop.html?category=Women", label: "Women" },
    { href: rootPrefix + "index.html", label: "Home" },
    { href: pagePrefix + "about.html", label: "eagle clavour" },
  ];

  const ICONS = {
    menu: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
    close:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="6" y1="6" x2="18" y2="18"/><line x1="6" y1="18" x2="18" y2="6"/></svg>',
    search:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>',
    user: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/></svg>',
    heart:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-7-4.5-9.5-9C1 9 3 5 7 5c2 0 3.5 1 5 3 1.5-2 3-3 5-3 4 0 6 4 4.5 7-2.5 4.5-9.5 9-9.5 9z"/></svg>',
    bag: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 7h14l-1.5 13a2 2 0 0 1-2 1.8H8.5a2 2 0 0 1-2-1.8z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="4" y1="12" x2="20" y2="12"/><polyline points="14 6 20 12 14 18"/></svg>',
    minus:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="5" y1="12" x2="19" y2="12"/><line x1="12" y1="5" x2="12" y2="19"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="6" y1="6" x2="18" y2="18"/><line x1="6" y1="18" x2="18" y2="6"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><polyline points="5 12 10 17 19 7"/></svg>',
    truck:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="6" width="13" height="11"/><path d="M15 9h4l3 4v4h-7"/><circle cx="6.5" cy="18.5" r="1.5"/><circle cx="17.5" cy="18.5" r="1.5"/></svg>',
    rotate:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="3 12 3 6 9 6"/><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6z"/><polyline points="9 12 11 14 15 10"/></svg>',
    download:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 4v12"/><polyline points="6 12 12 18 18 12"/><line x1="4" y1="21" x2="20" y2="21"/></svg>',
  };
  window.ICONS = ICONS;

  // Helper to fetch session
  window.Session = { logged_in: false, first_name: "", role: "" };
  try {
    var checkUrl = window.location.pathname.includes("/pages/")
      ? "../api/check_session.php"
      : "api/check_session.php";
    var req = new XMLHttpRequest();
    req.open("GET", checkUrl, false); // Synchronous fetch so layout doesn't flicker
    req.send(null);
    if (req.status === 200) {
      window.Session = JSON.parse(req.responseText);
    }
  } catch (e) {}

  function header() {
    const navLinks = NAV.map(
      (n) => `<a href="${n.href}" class="link-underline">${n.label}</a>`,
    ).join("");
    const drawerLinks = NAV.map(
      (n) => `<a href="${n.href}">${n.label}</a>`,
    ).join("");

    // Switch between "Login" and "Dashboard/Logout" depending on Session
    const userLink = window.Session.logged_in
      ? window.Session.role === "admin"
        ? rootPrefix + "admin/index.html"
        : pagePrefix + "dashboard.html"
      : pagePrefix + "login.html";

    return `
      <header class="header" id="site-header">
        <div class="container-luxe header-inner">
          <button class="menu-btn" id="menu-open" aria-label="Open menu">${ICONS.menu}</button>
          <nav class="nav-main">${navLinks}</nav>
          <a href="${rootPrefix + "index.html"}" class="brand"><b>EAGLE CLAVOUR</b></a>
          <div class="nav-icons">
            <button id="search-open" aria-label="Search">${ICONS.search}</button>
            <a href="${userLink}" aria-label="Account" class="icon-only-sm" title="${window.Session.logged_in ? "My Dashboard" : "Login"}">${ICONS.user}</a>
            <a href="${pagePrefix + "dashboard.html"}" aria-label="Wishlist" class="icon-only-sm">${ICONS.heart}</a>
            <a href="${pagePrefix + "cart.html"}" aria-label="Cart" class="cart-link">${ICONS.bag}<span class="cart-count" data-cart-count>0</span></a>
          </div>
        </div>
      </header>
      <div class="drawer hidden" id="mobile-drawer" role="dialog" aria-modal="true">
        <div class="container-luxe drawer-head">
          <span class="brand" style="position:static;transform:none">eagle clavour</span>
          <button id="menu-close" aria-label="Close menu">${ICONS.close}</button>
        </div>
        <nav class="container-luxe drawer-nav">
          ${drawerLinks}
          <div class="secondary eyebrow">
            <a href="${userLink}">${window.Session.logged_in ? "My Account" : "Login"}</a>
            ${window.Session.logged_in ? `<a href="#" onclick="logoutUser(event)">Logout</a>` : `<a href="${pagePrefix}register.html">Register</a>`}
            <a href="${pagePrefix + "contact.html"}">Contact</a>
          </div>
        </nav>
      </div>
      <div class="search-overlay hidden" id="search-overlay" role="dialog" aria-modal="true">
        <div class="container-luxe">
          <div class="search-row">
            ${ICONS.search}
            <input id="search-input" autofocus placeholder="Search the eagle clavour�" />
            <button id="search-close" aria-label="Close search">${ICONS.close}</button>
          </div>
          <p class="eyebrow" style="margin-top:2rem">Suggestions</p>
          <div class="search-suggest">
            ${["Cashmere coat", "Silk gown", "Leather tote", "Trench", "Blazer"].map((s) => `<a href="${pagePrefix + "shop.html"}">${s}</a>`).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function footer() {
    const cols = [
      {
        title: "eagle clavour",
        links: [
          [pagePrefix + "about.html", "About"],
          [pagePrefix + "contact.html", "Contact"],
          [pagePrefix + "shop.html", "Boutiques"],
        ],
      },
      {
        title: "Care",
        links: [
          [pagePrefix + "shipping.html", "Shipping"],
          [pagePrefix + "returns.html", "Returns & Refunds"],
          [pagePrefix + "contact.html", "Client services"],
        ],
      },
      {
        title: "Legal",
        links: [
          [pagePrefix + "privacy.html", "Privacy"],
          [pagePrefix + "terms.html", "Terms & Conditions"],
        ],
      },
    ];
    return `
      <footer class="footer">
        <div class="container-luxe footer-top">
          <div>
            <p class="eyebrow">The Letter</p>
            <h3>Receive the Eagle Clavour's quiet correspondence.</h3>
            <form class="footer-form" style="display:flex; gap:0.5rem; margin-top:1.5rem" onsubmit="event.preventDefault();window.toast('Subscribed.','You are now part of the VIP letter for early access.')">
              <input type="email" required placeholder="Your email address" class="input-luxe" style="flex:1; border:none; border-bottom:1px solid #000; background:transparent; padding:0.5rem 0;" />
              <button type="submit" class="btn-luxe" style="padding:0.5rem 1.5rem;"><span>Join</span></button>
            </form>
            <p class="legal-note" style="margin-top:1rem; font-size:0.875rem; color:#666;">Join the Eagle Clavour's premium side for private  access. By subscribing you agree to receive communications and accept our privacy policy.</p>
          </div>
          <div class="footer-cols">
            ${cols
              .map(
                (c) => `
              <div>
                <p class="eyebrow">${c.title}</p>
                <ul>${c.links.map(([h, l]) => `<li><a href="${h}" class="link-underline">${l}</a></li>`).join("")}</ul>
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
        <div class="footer-bottom">
          <div class="container-luxe row">
            <p>� <span id="copy-year"></span> eagle clavour. All rights reserved.</p>
            <p style="letter-spacing:.2em;text-transform:uppercase">Crafted in India � Worn worldwide</p>
          </div>
        </div>
      </footer>
    `;
  }

  window.logoutUser = async (e) => {
    e.preventDefault();
    try {
      const logoutUrl = window.location.pathname.includes("/pages/")
        ? "../api/logout.php"
        : "api/logout.php";
      await fetch(logoutUrl);
      window.toast("Logged out successfully");
      setTimeout(() => {
        window.location.href = window.location.pathname.includes("/pages/")
          ? "../index.html"
          : "index.html";
      }, 500);
    } catch (err) {
      console.error(err);
    }
  };

  function bindNavbar() {
    const drawer = document.getElementById("mobile-drawer");
    const search = document.getElementById("search-overlay");
    document
      .getElementById("menu-open")
      .addEventListener("click", () => drawer.classList.remove("hidden"));
    document
      .getElementById("menu-close")
      .addEventListener("click", () => drawer.classList.add("hidden"));
    drawer
      .querySelectorAll("a")
      .forEach((a) =>
        a.addEventListener("click", () => drawer.classList.add("hidden")),
      );
    document.getElementById("search-open").addEventListener("click", () => {
      search.classList.remove("hidden");
      setTimeout(() => document.getElementById("search-input").focus(), 50);
    });
    document
      .getElementById("search-close")
      .addEventListener("click", () => search.classList.add("hidden"));
    search.addEventListener("click", (e) => {
      if (e.target === search) search.classList.add("hidden");
    });

    const header = document.getElementById("site-header");
    const onScroll = () =>
      header.classList.toggle("scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    refreshCartCount();
    if (window.Shop) window.Shop.onChange(refreshCartCount);
  }

  function refreshCartCount() {
    const n = window.Shop ? window.Shop.cartCount() : 0;
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = n;
      el.dataset.count = n;
    });
  }

  // Toasts
  function ensureToaster() {
    let t = document.querySelector(".toaster");
    if (!t) {
      t = document.createElement("div");
      t.className = "toaster";
      document.body.appendChild(t);
    }
    return t;
  }
  window.toast = function (title, desc) {
    const t = ensureToaster();
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `<strong>${title}</strong>${desc ? `<span class="small">${desc}</span>` : ""}`;
    t.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      setTimeout(() => el.remove(), 400);
    }, 3500);
  };

  // Product card renderer
  window.renderProductCard = function (p) {
    const wished = window.Shop
      ? window.Shop.getWishlist().includes(p.id)
      : false;
    return `
      <a href="${pagePrefix + "product.html?id=" + p.id}" class="product-card">
        <div class="product-card-img">
          <img src="${rootPrefix}${p.front}" alt="${p.name}" loading="lazy" loading="lazy" class="img-front" />
          <img src="${rootPrefix}${p.back}" alt="${p.name} alternate view" loading="lazy" loading="lazy" class="img-back" />
          <button class="wishlist-btn ${wished ? "on" : ""}" data-wishlist="${p.id}" aria-label="Wishlist">${ICONS.heart}</button>
        </div>
        <div class="meta">
          <div>
            <p class="eyebrow">${p.category}</p>
            <h3>${p.name}</h3>
          </div>
          <p class="price">${window.formatPrice(p.price)}</p>
        </div>
      </a>
    `;
  };
  window.bindProductCardWishlists = function (root = document) {
    root.querySelectorAll("[data-wishlist]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.dataset.wishlist;
        window.Shop.toggleWishlist(id);
        btn.classList.toggle("on", window.Shop.getWishlist().includes(id));
      });
    });
  };

  // Mount layout
  window.mountLayout = function () {
    document.body.insertAdjacentHTML("afterbegin", header());
    const main = document.querySelector("main");
    if (main) main.insertAdjacentHTML("afterend", footer());
    else document.body.insertAdjacentHTML("beforeend", footer());
    document.getElementById("copy-year").textContent = new Date().getFullYear();
    bindNavbar();
    window.scrollTo({ top: 0 });
  };

  // Query helpers
  window.qs = (k) => new URLSearchParams(window.location.search).get(k);
})();
