/* Sugar Candle store preview: shared UI, catalogue, cart */
(function () {
  "use strict";

    var STORE_KEY = "sugar_candle_cart_v1";

  var PRODUCTS = [
    { id: "cinnamon-vanilla", name: "Cinnamon Vanilla Whipped", cat: "Dessert", price: 28, from: false, img: "images/cinnamon-vanilla.jpg", lead: "Hand poured", short: "Whipped wax, cinnamon and vanilla." },
    { id: "strawberry-shortcake", name: "Strawberry Shortcake", cat: "Dessert", price: 20, from: false, img: "images/strawberry-shortcake.jpg", lead: "Hand poured", short: "Strawberry and cream, in a jar." },
    { id: "matcha", name: "Iced Matcha Latte", cat: "Dessert", price: 28, from: false, img: "images/matcha.jpg", lead: "Hand poured", short: "Matcha and bergamot, poured like a latte." },
    { id: "coffee", name: "Iced Coffee Latte", cat: "Dessert", price: 28, from: false, img: "images/coffee.jpg", lead: "Hand poured", short: "Coffee scented, with wax ice on top." },
    { id: "birthday-cake", name: "Two-Layer Birthday Cake", cat: "Dessert", price: 35, from: false, img: "images/birthday-cake.jpg", lead: "Hand poured", short: "Two tiers of piped wax, strawberry shortcake scented." },
    { id: "milk-chocolate", name: "Whipped Milk Chocolate", cat: "Dessert", price: 20, from: false, img: "images/milk-chocolate.jpg", lead: "Hand poured", short: "Chocolate scented, whipped and swirled." },
    { id: "macaron", name: "Strawberry Cream Macaron", cat: "Dessert", price: 20, from: false, img: "images/macaron.jpg", lead: "Hand poured", short: "A macaron in wax, pink and cream." },
    { id: "merry-christmas", name: "Merry Christmas", cat: "Holiday", price: 20, from: false, img: "images/merry-christmas.jpg", lead: "Hand poured", short: "Fraser fir, finished with a gold lid." },
    { id: "christmas-tree", name: "Christmas Tree", cat: "Holiday", price: 28, from: false, img: "images/christmas-tree.jpg", lead: "Hand poured", short: "A whole tree in wax, Fraser fir scented." },
    { id: "gingerbread-house", name: "Gingerbread House", cat: "Holiday", price: 19.9, from: false, img: "images/gingerbread-house.jpg", lead: "Hand poured", short: "A gingerbread house in wax, for winter." },
    { id: "pink-winter", name: "Pink Winter", cat: "Holiday", price: 20, from: false, img: "images/pink-winter.jpg", lead: "Hand poured", short: "Pink, gingerbread scented, piped on top." },
    { id: "ghost", name: "Cute But Spooky Ghost", cat: "Novelty", price: 30, from: false, img: "images/ghost.jpg", lead: "Hand poured", short: "A ghost in wax, cranberry apple scented." },
    { id: "cat-candle", name: "Cat Candle", cat: "Novelty", price: 15, from: false, img: "images/cat-candle.jpg", lead: "Hand poured", short: "A small cat in wax, for cat people." },
    { id: "voodoo-doll", name: "Voodoo Doll", cat: "Novelty", price: 12, from: false, img: "images/voodoo-doll.jpg", lead: "Hand poured", short: "A little doll in wax, blue spruce scented." },
    { id: "daisy", name: "Daisy Flower", cat: "Novelty", price: 20, from: false, img: "images/daisy.jpg", lead: "Hand poured", short: "A daisy in wax, fresh floral scented." },
    { id: "car-diffuser", name: "Car Diffuser", cat: "Home", price: 10, from: false, img: "images/car-diffuser.jpg", lead: "Hand poured", short: "White tea and ginger, for the car." },
    { id: "strawberry-melts", name: "Strawberry Wax Melts", cat: "Home", price: 9.9, from: false, img: "images/strawberry-melts.jpg", lead: "Hand poured", short: "Strawberry shortcake wax melts." },
    { id: "chocolate-melts", name: "Chocolate Bar Wax Melts", cat: "Home", price: 9.9, from: false, img: "images/chocolate-melts.jpg", lead: "Hand poured", short: "A chocolate bar in wax, broken into squares." }
  ];

  var NAV = [
    { href: "shop.html", label: "Shop" },
    { href: "index.html#why", label: "Why Sugar" },
    { href: "index.html#reviews", label: "The Shop" },
    { href: "index.html#contact", label: "Contact" }
  ];

  function money(n) {
    var v = Number(n);
    return "$" + (v % 1 === 0 ? v.toLocaleString("en-US") : v.toFixed(2));
  }

  function product(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }

  /* ---------- cart storage ---------- */
  function readCart() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function writeCart(list) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(list));
    } catch (e) {}
    paintCount();
  }

  function addItem(id, variantLabel, unitPrice, qty) {
    var p = product(id);
    if (!p) return;
    var list = readCart();
    var key = id + "|" + (variantLabel || "");
    var found = null;
    for (var i = 0; i < list.length; i++) if (list[i].key === key) found = list[i];
    if (found) found.qty += qty;
    else
      list.push({
        key: key,
        id: id,
        name: p.name,
        variant: variantLabel || "",
        price: unitPrice,
        img: p.img,
        qty: qty
      });
    writeCart(list);
    toast(p.name + " added to your bag", "cart.html", "View bag");
  }

  function setQty(key, qty) {
    var list = readCart();
    list = list
      .map(function (it) {
        if (it.key === key) it.qty = qty;
        return it;
      })
      .filter(function (it) {
        return it.qty > 0;
      });
    writeCart(list);
  }

  function removeItem(key) {
    writeCart(
      readCart().filter(function (it) {
        return it.key !== key;
      })
    );
  }

  function cartCount() {
    return readCart().reduce(function (n, it) {
      return n + it.qty;
    }, 0);
  }

  function cartTotal() {
    return readCart().reduce(function (n, it) {
      return n + it.qty * it.price;
    }, 0);
  }

  function paintCount() {
    var n = cartCount();
    var els = document.querySelectorAll("[data-cart-count]");
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = n;
      els[i].setAttribute("data-empty", n === 0 ? "true" : "false");
    }
  }

  /* ---------- toast ---------- */
  function toast(msg, href, linkLabel) {
    var el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.innerHTML = "";
    var span = document.createElement("span");
    span.textContent = msg;
    el.appendChild(span);
    if (href) {
      var a = document.createElement("a");
      a.href = href;
      a.textContent = linkLabel || "View";
      el.appendChild(a);
    }
    requestAnimationFrame(function () {
      el.classList.add("show");
    });
    clearTimeout(el._t);
    el._t = setTimeout(function () {
      el.classList.remove("show");
    }, 4200);
  }

  /* ---------- chrome ---------- */
  function headerHTML() {
    var page = location.pathname.split("/").pop() || "index.html";
    var links = NAV.map(function (n) {
      var active = n.href.indexOf("shop") === 0 && page.indexOf("shop") === 0 ? " class=\"active\"" : "";
      return '<a href="' + n.href + '"' + active + ">" + n.label + "</a>";
    }).join("");
    return (
      '<div class="demo-bar"><strong>Design preview</strong> &nbsp;\u00b7&nbsp; Unofficial design preview for Sugar Candle. No payment is taken.</div>' +
      '<header class="site"><div class="wrap nav">' +
      '<a class="brand" href="index.html"><img src="images/logo.png" alt="Sugar Candle">' +
      "<span>Sugar Candle</span></a>" +
      '<button class="menu-btn" aria-expanded="false" aria-controls="navlinks">Menu</button>' +
      '<nav class="nav-links" id="navlinks">' +
      links +
      '<a class="cart-link" href="cart.html">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 7h12l-1.2 12.2a1.6 1.6 0 0 1-1.6 1.4H8.8a1.6 1.6 0 0 1-1.6-1.4L6 7Z"/><path d="M9.2 7V5.6a2.8 2.8 0 0 1 5.6 0V7"/></svg>' +
      '<span class="cart-count" data-cart-count data-empty="true">0</span>' +
      "</a></nav></div></header>"
    );
  }

  function footerHTML() {
    return (
      '<footer class="site" id="contact"><div class="wrap">' +
      '<div class="foot-grid">' +
      "<div>" +
      '<div class="foot-brand"><img src="images/logo.png" alt="">' +
      "<p>Hand poured soy candles, made in small batches in Massachusetts.</p></div>" +
      '<a href="https://mysugarcandle.com/pages/contact" target="_blank" rel="noopener">Contact the shop</a>' +
      '<a href="https://www.instagram.com/sugar.candle.co" target="_blank" rel="noopener">Instagram</a>' +
      '<a href="https://www.etsy.com/shop/MySugarCandle" target="_blank" rel="noopener">Etsy shop</a>' +
      "<p style=\"font-size:.86rem;color:#c9a3ae;margin-top:14px\">Free shipping on US orders over $45. Ships from Massachusetts.</p>" +
      "</div>" +
      "<div><h4>Shop</h4>" +
      '<a href="shop.html">All candles</a><a href="product-cinnamon-vanilla.html">Cinnamon Vanilla Whipped</a>' +
      '<a href="product-merry-christmas.html">Merry Christmas</a><a href="product-matcha.html">Iced Matcha Latte</a>' +
      '<a href="product-strawberry-melts.html">Wax Melts</a></div>' +
      "<div><h4>The shop</h4>" +
      '<a href="index.html#why">Why sugar</a><a href="index.html#reviews">The shop</a>' +
      '<a href="index.html#ship">Shipping</a><a href="cart.html">Your bag</a></div>' +
      "</div>" +
      '<div class="credit"><span>Design and build: <a href="https://ahmedhassanhamed.github.io/portfolio-preview/" target="_blank" rel="noopener">Ahmed Hassan</a></span>' +
      "<span>Unofficial design preview. Products, prices and photos belong to Sugar Candle.</span></div>" +
      "</div></footer>"
    );
  }

  function mountChrome() {
    var h = document.getElementById("site-header");
    if (h) h.innerHTML = headerHTML();
    var f = document.getElementById("site-footer");
    if (f) f.innerHTML = footerHTML();
    var btn = document.querySelector(".menu-btn");
    var links = document.getElementById("navlinks");
    if (btn && links) {
      btn.addEventListener("click", function () {
        var open = links.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    paintCount();
  }

  /* ---------- shop grid ---------- */
  function cardHTML(p) {
    return (
      '<a class="card" href="product-' + p.id + '.html" data-cat="' + p.cat + '">' +
      '<div class="card-media"><img src="' + p.img + '" alt="' + p.name + '" loading="lazy">' +
      '<span class="card-tag">Hand poured</span></div>' +
      '<div class="card-body"><h3>' + p.name + "</h3>" +
      '<div class="card-price">' + (p.from ? "From " : "") + money(p.price) + "</div>" +
      '<div class="card-note">' + p.lead + "</div></div></a>"
    );
  }

  function mountGrid(selector, ids) {
    var el = document.querySelector(selector);
    if (!el) return;
    var list = ids ? ids.map(product).filter(Boolean) : PRODUCTS;
    el.innerHTML = list.map(cardHTML).join("");
  }

  function mountFilters() {
    var bar = document.querySelector("[data-filters]");
    var grid = document.querySelector("[data-shop-grid]");
    if (!bar || !grid) return;
    var cats = ["All"].concat(
      PRODUCTS.map(function (p) {
        return p.cat;
      }).filter(function (c, i, a) {
        return a.indexOf(c) === i;
      })
    );
    bar.innerHTML = cats
      .map(function (c, i) {
        return '<button class="chip" data-cat="' + c + '" aria-pressed="' + (i === 0) + '">' + c + "</button>";
      })
      .join("");
    bar.addEventListener("click", function (e) {
      var b = e.target.closest(".chip");
      if (!b) return;
      Array.prototype.forEach.call(bar.children, function (c) {
        c.setAttribute("aria-pressed", c === b ? "true" : "false");
      });
      var cat = b.getAttribute("data-cat");
      Array.prototype.forEach.call(grid.children, function (card) {
        card.style.display = cat === "All" || card.getAttribute("data-cat") === cat ? "" : "none";
      });
    });
  }

  /* ---------- product page ---------- */
  function mountProduct() {
    var root = document.querySelector("[data-product]");
    if (!root) return;
    var id = root.getAttribute("data-product");
    var p = product(id);
    if (!p) return;

    var opts = root.querySelectorAll('input[name="variant"]');
    var priceEl = root.querySelector("[data-price]");
    var unit = p.price;

    function sync() {
      var checked = root.querySelector('input[name="variant"]:checked');
      if (checked && checked.getAttribute("data-price")) unit = Number(checked.getAttribute("data-price"));
      if (priceEl) priceEl.textContent = money(unit);
    }
    Array.prototype.forEach.call(opts, function (o) {
      o.addEventListener("change", sync);
    });
    sync();

    var qtyEl = root.querySelector("[data-qty]");
    root.querySelectorAll("[data-qty-step]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = parseInt(qtyEl.textContent, 10) + Number(b.getAttribute("data-qty-step"));
        qtyEl.textContent = Math.max(1, Math.min(20, v));
      });
    });

    var add = root.querySelector("[data-add]");
    if (add) {
      add.addEventListener("click", function () {
        var checked = root.querySelector('input[name="variant"]:checked');
        var label = checked ? checked.getAttribute("data-label") : "";
        addItem(id, label, unit, parseInt(qtyEl.textContent, 10));
      });
    }

    var thumbs = root.querySelectorAll("[data-thumb]");
    var main = root.querySelector("[data-main-img]");
    Array.prototype.forEach.call(thumbs, function (t) {
      t.addEventListener("click", function () {
        main.src = t.getAttribute("data-thumb");
        Array.prototype.forEach.call(thumbs, function (x) {
          x.classList.remove("active");
        });
        t.classList.add("active");
      });
    });
  }

  /* ---------- cart page ---------- */
  function orderText(form) {
    var lines = ["New order from the Sugar Candle website", ""];
    readCart().forEach(function (it) {
      lines.push(
        it.qty + " x " + it.name + (it.variant ? " (" + it.variant + ")" : "") + " · " + money(it.price * it.qty)
      );
    });
    lines.push("", "Subtotal: " + money(cartTotal()));
    lines.push("", "Name: " + form.name, "Email: " + form.email, "Ship to: " + form.address);
    if (form.notes) lines.push("", "Notes: " + form.notes);
    return lines.join("\n");
  }

  function mountCart() {
    var root = document.querySelector("[data-cart]");
    if (!root) return;
    var listEl = root.querySelector("[data-cart-items]");
    var sumEl = root.querySelector("[data-cart-summary]");
    var formEl = root.querySelector("[data-order-form]");

    function render() {
      var list = readCart();
      if (!list.length) {
        listEl.innerHTML =
          '<div class="empty"><h2>Your bag is empty</h2>' +
          '<p style="color:var(--ink-soft)">Every piece is made to order. Start with the collection.</p>' +
          '<a class="btn" href="shop.html">Shop the collection</a></div>';
        if (sumEl) sumEl.style.display = "none";
        return;
      }
      if (sumEl) sumEl.style.display = "";
      listEl.innerHTML = list
        .map(function (it) {
          return (
            '<div class="cart-item" data-key="' + it.key + '">' +
            '<img src="' + it.img + '" alt="' + it.name + '">' +
            "<div><h3>" + it.name + "</h3>" +
            (it.variant ? '<div class="variant">' + it.variant + "</div>" : "") +
            '<div class="qty small" style="margin-top:12px">' +
            '<button data-step="-1" aria-label="Decrease quantity">−</button>' +
            "<span>" + it.qty + "</span>" +
            '<button data-step="1" aria-label="Increase quantity">+</button></div>' +
            '<button class="remove" data-remove>Remove</button></div>' +
            '<div class="line-price">' + money(it.price * it.qty) + "</div></div>"
          );
        })
        .join("");
      if (sumEl) {
        Array.prototype.forEach.call(sumEl.querySelectorAll("[data-subtotal]"), function (el) {
          el.textContent = money(cartTotal());
        });
        Array.prototype.forEach.call(sumEl.querySelectorAll("[data-count]"), function (el) {
          el.textContent = cartCount() === 1 ? "1 item" : cartCount() + " items";
        });
      }
      paintCount();
    }

    listEl.addEventListener("click", function (e) {
      var item = e.target.closest(".cart-item");
      if (!item) return;
      var key = item.getAttribute("data-key");
      var step = e.target.getAttribute("data-step");
      if (step) {
        var cur = readCart().filter(function (x) {
          return x.key === key;
        })[0];
        setQty(key, cur.qty + Number(step));
        render();
      }
      if (e.target.hasAttribute("data-remove")) {
        removeItem(key);
        render();
      }
    });

    if (formEl) {
      formEl.addEventListener("submit", function (e) {
        e.preventDefault();
        var f = formEl.elements;
        var data = {
          name: (f.name ? f.name.value : "").trim(),
          email: (f.email ? f.email.value : "").trim(),
          address: (f.address ? f.address.value : "").trim(),
          notes: (f.notes ? f.notes.value : "").trim()
        };
        if (!data.name || !data.email || !data.address) {
          toast("Add your name, email and shipping address");
          return;
        }
        var body = orderText(data);
        var box = root.querySelector("[data-confirm]");
        box.innerHTML =
          "<h3>Order ready to send</h3>" +
          "<p>This is a design preview, so nothing is charged and nothing is sent. In a live build the order lands in your inbox and in your Shopify orders. This is what the customer would send.</p><pre>" +
          body.replace(/&/g, "&amp;").replace(/</g, "&lt;") +
          '</pre><button class="btn" type="button" data-copy>Copy the order</button>';
        box.hidden = false;
        var copy = box.querySelector("[data-copy]");
        if (copy)
          copy.addEventListener("click", function () {
            if (navigator.clipboard) navigator.clipboard.writeText(body);
            copy.textContent = "Copied";
          });
        box.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    render();
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    mountChrome();
    mountGrid("[data-featured]", ["cinnamon-vanilla", "merry-christmas", "matcha", "ghost"]);
    mountGrid("[data-shop-grid]");
    mountFilters();
    mountProduct();
    mountCart();
  });
})();
