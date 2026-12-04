// Business details and menu data for the Kali Ghata website.
// Menu names and legible prices are transcribed from the supplied menu photos.
// Items with unclear prices are listed as "Ask price" instead of guessing.

window.KALI_GHATA = {
    business: {
        name: "Kali Ghata",
        since: 1987,
        address: "Arya Samaj Road, Uttam Nagar, New Delhi, India",
        phone: "+919205150220",
        whatsapp: "919205150220",
        opens: "8:00 AM"
    },
    counters: [
        {
            title: "Mithai",
            hindi: "मिठाई",
            kicker: "THE SWEET COUNTER",
            description: "Traditional Indian sweets and gift boxes for the moments worth celebrating.",
            image: "images/premium-mithai-gift-box.webp",
            alt: "Kali Ghata premium mithai gift box with traditional Indian sweets",
            link: "#menu",
            button: "Explore mithai",
            watermark: "मिठाई",
            theme: "mithai",
            menuCategory: "mithai",
            photo: true
        },
        {
            title: "Namkeen",
            hindi: "नमकीन",
            kicker: "THE SNACK COUNTER",
            description: "Samosas and savoury snacks from the front counter.",
            image: "images/samosa-board-1100.webp",
            alt: "Illustrative photograph of samosas served on a wooden board",
            link: "#menu",
            button: "See quick bites",
            watermark: "नमकीन",
            theme: "namkeen",
            menuCategory: "snacks",
            photo: false
        },
        {
            title: "North Indian",
            hindi: "उत्तर भारतीय",
            kicker: "THE MAIN COURSE",
            description: "Paneer curries, dal makhani, breads and thalis.",
            image: "images/paneer-curry-kadai-1100.webp",
            alt: "Illustrative photograph of kadai paneer curry",
            link: "#menu",
            button: "See mains & thalis",
            watermark: "उत्तर भारतीय",
            theme: "north",
            menuCategory: "north",
            photo: false
        },
        {
            title: "Chinese",
            hindi: "चाइनीज़",
            kicker: "WOK-FIRED FAVOURITES",
            description: "Noodles, chilli paneer and familiar Indo-Chinese favourites.",
            image: "images/veg-noodles-plate-1100.webp",
            alt: "Illustrative photograph of vegetable noodles on a plate",
            link: "#menu",
            button: "See Chinese dishes",
            watermark: "चाइनीज़",
            theme: "chinese",
            menuCategory: "chinese",
            photo: false
        },
        {
            title: "Tandoori",
            hindi: "तंदूरी",
            kicker: "FROM THE CLAY OVEN",
            description: "Paneer tikka, soya chaap and tandoori starters.",
            image: "images/paneer-tikka-skewers-1100.webp",
            alt: "Illustrative photograph of paneer tikka skewers",
            link: "#menu",
            button: "See tandoori starters",
            watermark: "तंदूरी",
            theme: "tandoori",
            menuCategory: "starters",
            photo: false
        }
    ],
    giftBoxes: [
        {
            name: "Premium mithai collection",
            note: "Traditional sweets packed for sharing and celebration.",
            image: "images/premium-mithai-gift-box.webp",
            alt: "Premium Kali Ghata mithai gift box"
        },
        {
            name: "Peach festive box",
            note: "A bright gift box with traditional Indian sweets.",
            image: "images/mithai-gift-box-peach.webp",
            alt: "Peach Kali Ghata mithai gift box"
        },
        {
            name: "Mint ladoo box",
            note: "Ladoo presented in Kali Ghata's mint green gift packaging.",
            image: "images/mithai-gift-box-mint.webp",
            alt: "Mint green Kali Ghata ladoo gift box"
        }
    ],
    menu: [
        { id: "kaju-katli", category: "mithai", name: "Kaju Katli", price: null },
        { id: "gajar-halwa", category: "mithai", name: "Gajar Halwa", price: null },
        { id: "dahi-samosa", category: "snacks", name: "Dahi Samosa", price: null },
        { id: "rajkachori", category: "snacks", name: "Rajkachori", price: null },
        { id: "choor-choor-naan", category: "combos", name: "Choor Choor Naan + Dal Makhani (1 pc)", price: 100 },
        { id: "amritsari-kulcha", category: "combos", name: "Amritsari Kulcha + Pindi Chole (1 pc)", price: 100 },
        { id: "rajma-rice", category: "combos", name: "Rajma + Rice", price: 100 },
        { id: "purani-dilli-chole-rice", category: "combos", name: "Purani Dilli Ke Chole Rice", price: 100 },
        { id: "makki-roti-sarso-saag", category: "combos", name: "Makki Di Roti + Sarso Da Saag", price: 190 },
        { id: "rice-noodles-combo", category: "combos", name: "Rice / Noodles + Chilly Paneer / Manchurian Gravy", price: 120 },
        { id: "paneer-thali", category: "combos", name: "Paneer + Yellow Dal + Subji + Rice + Tawa Chapati + Raita + Salad", price: 225 },
        { id: "special-thali", category: "combos", name: "Special Thali with Dal Makhani, Pulao, Raita, Salad, Sweet & Papad", price: 250 },
        { id: "tandoori-platter", category: "combos", name: "Paneer Tikka + Malai Soya Chaap + Veg Kebab + Tandoori Aloo", price: 250 },
        { id: "snack-platter", category: "combos", name: "Spring Roll + Veg Dimsums + Paneer Momo + Paneer Chilli Dry", price: 240 },
        { id: "kathi-kebab", category: "combos", name: "Kathi Kebab with Roomali Roti", price: 120 },

        { id: "masala-dosa", category: "south", name: "Masala Dosa", price: null },
        { id: "paper-dosa", category: "south", name: "Paper Dosa", price: null },
        { id: "onion-masala-dosa", category: "south", name: "Onion Masala Dosa", price: null },
        { id: "paneer-dosa", category: "south", name: "Paneer Dosa", price: null },
        { id: "mysore-dosa", category: "south", name: "Mysore Dosa", price: null },
        { id: "mysore-masala-dosa", category: "south", name: "Mysore Masala Dosa", price: null },
        { id: "onion-rawa-dosa", category: "south", name: "Onion Rawa Dosa", price: null },
        { id: "plain-uttapam", category: "south", name: "Plain Uttapam", price: null },
        { id: "mix-veg-uttapam", category: "south", name: "Mix Veg Uttapam", price: null },
        { id: "medhu-vada", category: "south", name: "Medhu Vada (2 pc)", price: null },
        { id: "dahi-vada", category: "south", name: "Dahi Vada (2 pc)", price: null },
        { id: "idli", category: "south", name: "Idli (2 pc)", price: null },

        { id: "samosa", category: "snacks", name: "Samosa", price: null },
        { id: "matar-samosa", category: "snacks", name: "Matar Samosa", price: null },
        { id: "hyderabadi-samosa", category: "snacks", name: "Hyderabadi Samosa", price: null },
        { id: "dal-kachori", category: "snacks", name: "Dal Kachori", price: null },
        { id: "paneer-bread-pakora", category: "snacks", name: "Paneer Bread Pakora", price: null },
        { id: "pyaz-kachori", category: "snacks", name: "Pyaz Kachori", price: null },
        { id: "matar-kachori", category: "snacks", name: "Matar Kachori", price: null },
        { id: "mirch-pakora", category: "snacks", name: "Mirch Pakora", price: null },
        { id: "paneer-pakora", category: "snacks", name: "Paneer Pakora", price: null },
        { id: "dhokla", category: "snacks", name: "Dhokla", price: null },
        { id: "khandvi", category: "snacks", name: "Khandvi", price: null },
        { id: "aloo-patty", category: "snacks", name: "Aloo Patty", price: null },
        { id: "paneer-patty", category: "snacks", name: "Paneer Patty", price: null },
        { id: "veg-sandwich", category: "snacks", name: "Veg Sandwich", price: null },

        { id: "cream-tomato", category: "soups", name: "Cream of Tomato", price: 100 },
        { id: "tomato-shorba", category: "soups", name: "Tomato Shorba", price: 120 },
        { id: "veg-manchow", category: "soups", name: "Veg Manchow Soup", price: 110 },
        { id: "hot-sour", category: "soups", name: "Hot & Sour Soup", price: 110 },
        { id: "lemon-coriander", category: "soups", name: "Lemon Coriander Soup", price: 110 },
        { id: "sweet-corn", category: "soups", name: "Sweet Corn Veg Soup", price: 110 },

        { id: "paneer-tikka", category: "starters", name: "Paneer Tikka", price: 210 },
        { id: "achari-paneer-tikka", category: "starters", name: "Achari Paneer Tikka", price: 220 },
        { id: "malai-paneer-tikka", category: "starters", name: "Malai Paneer Tikka", price: 220 },
        { id: "haryali-paneer-tikka", category: "starters", name: "Haryali Paneer Tikka", price: 240 },
        { id: "tandoori-soya-chaap", category: "starters", name: "Tandoori Soya Chaap", price: 180 },
        { id: "malai-soya-chaap", category: "starters", name: "Malai Soya Chaap", price: 220 },
        { id: "achari-soya-chaap", category: "starters", name: "Achari Soya Chaap", price: 200 },
        { id: "afghani-soya-chaap", category: "starters", name: "Afghani Soya Chaap", price: 220 },
        { id: "pudina-soya-chaap", category: "starters", name: "Pudina Soya Chaap", price: 220 },
        { id: "galawati-kebab", category: "starters", name: "Galawati Kebab", price: 230 },
        { id: "vegetable-seekh", category: "starters", name: "Tandoori Vegetable Seekh", price: 180 },
        { id: "tandoori-mushroom", category: "starters", name: "Tandoori Mushroom", price: 240 },
        { id: "bharwan-aloo", category: "starters", name: "Bharwan Tandoori Aloo", price: 180 },
        { id: "tandoori-momos", category: "starters", name: "Tandoori Momos", price: 180 },
        { id: "masala-papad", category: "starters", name: "Masala Papad (2 pc)", price: 80 },
        { id: "chilli-paneer", category: "chinese", name: "Chilli Paneer Dry", price: 200 },
        { id: "veg-manchurian-dry", category: "chinese", name: "Veg Manchurian Dry", price: 200 },
        { id: "chilli-mushroom", category: "chinese", name: "Chilli Mushroom", price: 200 },
        { id: "crispy-vegetable", category: "chinese", name: "Crispy Vegetable", price: 200 },
        { id: "veg-spring-roll", category: "chinese", name: "Veg Spring Roll", price: 180 },
        { id: "honey-chilli-potato", category: "chinese", name: "Honey Chilli Potato", price: 180 },
        { id: "french-fries", category: "chinese", name: "French Fries", price: 90 },
        { id: "crumbed-fry-momo", category: "chinese", name: "Crumbed Fry Momo", price: 180 },
        { id: "cheese-garlic-toast", category: "chinese", name: "Cheese Garlic Toast", price: 120 },

        { id: "kadai-paneer", category: "north", name: "Kadai Paneer", price: 240 },
        { id: "paneer-makhani", category: "north", name: "Paneer Makhani", price: 240 },
        { id: "shahi-paneer", category: "north", name: "Shahi Paneer", price: 240 },
        { id: "palak-paneer", category: "north", name: "Palak Paneer", price: 240 },
        { id: "paneer-butter-masala", category: "north", name: "Paneer Butter Masala", price: 240 },
        { id: "mutter-paneer", category: "north", name: "Mutter Paneer", price: 240 },
        { id: "paneer-tikka-masala", category: "north", name: "Paneer Tikka Masala", price: 260 },
        { id: "malai-kofta", category: "north", name: "Malai Kofta", price: 260 },
        { id: "kadai-mushroom", category: "north", name: "Kadai Mushroom", price: 250 },
        { id: "mutter-mushroom", category: "north", name: "Mutter Mushroom", price: 250 },
        { id: "meethi-makai", category: "north", name: "Meethi Makai Matar Malai", price: 260 },
        { id: "dum-aloo", category: "north", name: "Dum Aloo", price: 240 },
        { id: "aloo-jeera", category: "north", name: "Aloo Jeera", price: 150 },
        { id: "aloo-gobhi", category: "north", name: "Aloo Gobhi Adraki", price: 180 },
        { id: "gobhi-masala", category: "north", name: "Gobhi Masala", price: 180 },
        { id: "soya-chaap-masala", category: "north", name: "Soya Chaap Masala", price: 240 },
        { id: "chana-masala", category: "north", name: "Chana Masala Pindi", price: 180 },
        { id: "ghee-dal-tadka", category: "north", name: "Ghee Dal Tadka", price: 170 },
        { id: "dal-makhani", category: "north", name: "Dal Makhani", price: 200 },
        { id: "makhani-rajma", category: "north", name: "Makhani Rajma", price: 180 },

        { id: "veg-biryani", category: "rice", name: "Veg Biryani with Papad & Raita", price: 240 },
        { id: "pulao", category: "rice", name: "Pulao (Peas, Veg, Jeera)", price: 170 },
        { id: "steamed-rice", category: "rice", name: "Steamed Rice", price: 140 },
        { id: "plain-curd", category: "rice", name: "Plain Curd", price: 100 },
        { id: "boondi-raita", category: "rice", name: "Boondi Raita", price: 110 },
        { id: "mix-veg-raita", category: "rice", name: "Mix Veg Raita", price: 150 },
        { id: "pineapple-raita", category: "rice", name: "Pineapple Raita", price: 110 },
        { id: "tandoori-roti", category: "breads", name: "Tandoori Roti", price: 20 },
        { id: "butter-roti", category: "breads", name: "Butter Roti", price: 25 },
        { id: "missi-roti", category: "breads", name: "Missi Roti", price: 40 },
        { id: "tawa-roti", category: "breads", name: "Tawa Roti", price: 25 },
        { id: "plain-naan", category: "breads", name: "Plain Naan", price: 50 },
        { id: "butter-naan", category: "breads", name: "Butter Naan", price: 60 }
    ]
};


// KALI GHATA WEBSITE — INTERACTIONS
// Menu, cart and WhatsApp order text use plain JavaScript.
// GSAP and ScrollTrigger are used only for visual motion and scroll effects.

document.addEventListener("DOMContentLoaded", function () {
    const business = window.KALI_GHATA.business;
    const menuData = window.KALI_GHATA.menu;
    const countersData = window.KALI_GHATA.counters;
    const giftData = window.KALI_GHATA.giftBoxes;
    const animationReady = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cart = [];
    let activeSearch = "";
    let activeCounter = 0;
    let activeGift = 0;
    let toastTimer = null;

    // Small helper to show a temporary message.
    function showToast(message) {
        const toast = document.getElementById("toast");
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 2200);
    }

    // Mobile navigation opens and closes when the menu button is clicked.
    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");

    if (navToggle && navLinks) {
        navToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");
            navToggle.textContent = navLinks.classList.contains("open") ? "×" : "☰";
        });

        const navAnchors = navLinks.querySelectorAll("a");
        for (let i = 0; i < navAnchors.length; i++) {
            navAnchors[i].addEventListener("click", function () {
                navLinks.classList.remove("open");
                navToggle.textContent = "☰";
            });
        }
    }

    // Menu categories are shown as a long paper menu with a side index.
    const categoryDetails = [
        { id: "snacks", label: "Quick bites", hindi: "झटपट", number: "01" },
        { id: "north", label: "North Indian mains", hindi: "उत्तर भारतीय", number: "02" },
        { id: "breads", label: "Indian breads", hindi: "रोटी · नान", number: "03" },
        { id: "combos", label: "Combos & mini meals", hindi: "थाली", number: "04" },
        { id: "rice", label: "Rice & raita", hindi: "चावल · रायता", number: "05" },
        { id: "south", label: "South Indian", hindi: "दक्षिण भारतीय", number: "06" },
        { id: "soups", label: "Soups", hindi: "सूप", number: "07" },
        { id: "chinese", label: "Chinese & continental", hindi: "चाइनीज़", number: "08" },
        { id: "starters", label: "Tandoori starters", hindi: "तंदूरी", number: "09" },
        { id: "mithai", label: "Mithai & sweets", hindi: "मिठाई", number: "10" }
    ];

    function getCartQuantity(itemId) {
        for (let i = 0; i < cart.length; i++) {
            if (cart[i].id === itemId) return cart[i].quantity;
        }
        return 0;
    }

    function setActiveMenuLink(categoryId) {
        const sideLinks = document.querySelectorAll("[data-menu-jump]");
        for (let i = 0; i < sideLinks.length; i++) {
            sideLinks[i].classList.toggle("active", sideLinks[i].getAttribute("data-menu-jump") === categoryId);
        }
    }

    function renderMenu() {
        const menuGrid = document.getElementById("menu-grid");
        if (!menuGrid) return;

        let output = "";
        let visibleItems = 0;

        for (let c = 0; c < categoryDetails.length; c++) {
            const category = categoryDetails[c];
            let categoryItems = "";
            let shownInCategory = 0;

            for (let i = 0; i < menuData.length; i++) {
                const item = menuData[i];
                const matchesCategory = category.id === item.category;
                const matchesSearch = item.name.toLowerCase().indexOf(activeSearch) !== -1;

                if (matchesCategory && matchesSearch) {
                    const priceText = item.price === null ? "Ask shop" : "₹" + item.price;
                    const quantity = getCartQuantity(item.id);
                    let orderControl = "";

                    if (quantity === 0) {
                        orderControl = `<button class="menu-add" type="button" data-add-id="${item.id}">+ Add</button>`;
                    } else {
                        orderControl = `<div class="menu-stepper">
                            <button type="button" data-menu-minus="${item.id}" aria-label="Remove one ${item.name}">−</button>
                            <span>${quantity}</span>
                            <button type="button" data-menu-plus="${item.id}" aria-label="Add one ${item.name}">+</button>
                        </div>`;
                    }

                    categoryItems += `<div class="menu-item">
                        <div class="menu-item-main">
                            <span class="menu-item-name">${item.name}</span>
                            <span class="menu-item-leader"></span>
                        </div>
                        <span class="menu-item-price">${priceText}</span>
                        ${orderControl}
                    </div>`;
                    shownInCategory++;
                    visibleItems++;
                }
            }

            if (shownInCategory > 0) {
                output += `<section class="menu-category-section" id="menu-category-${category.id}" data-menu-category="${category.id}">
                    <div class="menu-category-heading">
                        <span class="menu-category-number">${category.number}</span>
                        <div class="menu-category-title">
                            <h4>${category.label}</h4>
                            <span lang="hi">${category.hindi}</span>
                        </div>
                        <span class="menu-category-count">${shownInCategory} DISH${shownInCategory === 1 ? "" : "ES"}</span>
                    </div>
                    <div class="menu-items">${categoryItems}</div>
                </section>`;
            }
        }

        menuGrid.innerHTML = output;
        const noResults = document.getElementById("menu-no-results");
        if (noResults) noResults.classList.toggle("hidden", visibleItems > 0);
    }

    renderMenu();

    // Sidebar links jump to their section in the long menu.
    const menuSidebarLinks = document.querySelectorAll("[data-menu-jump]");
    for (let i = 0; i < menuSidebarLinks.length; i++) {
        menuSidebarLinks[i].addEventListener("click", function () {
            if (activeSearch !== "") {
                activeSearch = "";
                if (menuSearch) menuSearch.value = "";
                renderMenu();
            }
            setActiveMenuLink(menuSidebarLinks[i].getAttribute("data-menu-jump"));
        });
    }

    // Keep the menu index highlight aligned with the section being read.
    window.addEventListener("scroll", function () {
        const menuSection = document.getElementById("menu");
        if (!menuSection) return;
        const menuBounds = menuSection.getBoundingClientRect();
        if (menuBounds.bottom < 120 || menuBounds.top > window.innerHeight - 120) return;

        const menuSections = document.querySelectorAll("[data-menu-category]");
        let activeId = "";
        for (let i = 0; i < menuSections.length; i++) {
            if (menuSections[i].getBoundingClientRect().top <= 190) {
                activeId = menuSections[i].getAttribute("data-menu-category");
            }
        }
        if (activeId !== "") setActiveMenuLink(activeId);
    });

    // Search checks dish names across every menu category.
    const menuSearch = document.getElementById("menu-search");
    if (menuSearch) {
        menuSearch.addEventListener("input", function () {
            activeSearch = menuSearch.value.toLowerCase().trim();
            renderMenu();
        });
    }

    // Shopping bag: add, increase or decrease an item's quantity.
    function findMenuItem(itemId) {
        for (let i = 0; i < menuData.length; i++) {
            if (menuData[i].id === itemId) return menuData[i];
        }
        return null;
    }

    function changeCartQuantity(itemId, amount) {
        const item = findMenuItem(itemId);
        if (!item) return;

        let found = false;
        for (let i = 0; i < cart.length; i++) {
            if (cart[i].id === itemId) {
                cart[i].quantity += amount;
                found = true;
            }
        }

        if (!found && amount > 0) {
            cart.push({ id: item.id, name: item.name, price: item.price, quantity: amount });
        }

        const remainingCart = [];
        for (let i = 0; i < cart.length; i++) {
            if (cart[i].quantity > 0) remainingCart.push(cart[i]);
        }
        cart = remainingCart;
        updateCart();
        renderMenu();
    }

    function addToCart(itemId) {
        const item = findMenuItem(itemId);
        if (!item) return;
        changeCartQuantity(itemId, 1);
        showToast(item.name + " added to your order");
    }

    const menuGrid = document.getElementById("menu-grid");
    if (menuGrid) {
        menuGrid.addEventListener("click", function (event) {
            const addId = event.target.getAttribute("data-add-id");
            const plusId = event.target.getAttribute("data-menu-plus");
            const minusId = event.target.getAttribute("data-menu-minus");

            if (addId) addToCart(addId);
            if (plusId) changeCartQuantity(plusId, 1);
            if (minusId) changeCartQuantity(minusId, -1);
        });
    }

    function updateCart() {
        const drawerItems = document.getElementById("drawer-items");
        const totalElement = document.getElementById("cart-total");
        const countElements = document.querySelectorAll("[data-cart-count]");
        let count = 0;
        let total = 0;
        let unknownPrice = false;
        let rows = "";

        for (let i = 0; i < cart.length; i++) {
            const item = cart[i];
            count += item.quantity;
            if (item.price === null) {
                unknownPrice = true;
            } else {
                total += item.price * item.quantity;
            }

            const priceText = item.price === null ? "Price confirmed by shop" : "₹" + item.price + " each";
            rows += `<div class="cart-row">
                <div><div class="cart-row-name">${item.name}</div><div class="cart-row-price">${priceText}</div></div>
                <div class="cart-quantity">
                    <button type="button" data-cart-minus="${item.id}" aria-label="Remove one">−</button>
                    <span>${item.quantity}</span>
                    <button type="button" data-cart-plus="${item.id}" aria-label="Add one">+</button>
                </div>
            </div>`;
        }

        for (let j = 0; j < countElements.length; j++) {
            countElements[j].textContent = count;
        }
        const cartBar = document.getElementById("menu-cart-bar");
        const cartBarTotal = document.getElementById("cart-bar-total");
        if (cartBar) cartBar.classList.toggle("is-visible", count > 0);
        if (cartBarTotal) cartBarTotal.textContent = "₹" + total + (unknownPrice ? " + ask price" : "");

        if (drawerItems) {
            drawerItems.innerHTML = rows || '<p class="empty-cart">Your bag is empty. Add something delicious.</p>';
            addCartRowEvents();
        }

        if (totalElement) {
            totalElement.textContent = "₹" + total + (unknownPrice ? " + ask-price items" : "");
        }

        const sendOrder = document.getElementById("send-order");
        if (sendOrder) {
            const orderName = document.getElementById("order-name");
            const orderNote = document.getElementById("order-note");
            let message = "Hello Kali Ghata, I would like to enquire about this order:\n";

            if (cart.length === 0) {
                message += "Please share today's menu and availability.";
            } else {
                for (let k = 0; k < cart.length; k++) {
                    const item = cart[k];
                    const price = item.price === null ? "price to confirm" : "₹" + item.price;
                    message += "\n" + (k + 1) + ". " + item.name + " x " + item.quantity + " — " + price;
                }
                message += "\n\nEstimated subtotal for priced items: ₹" + total;
                if (unknownPrice) message += "\nPlease confirm the price of items marked Ask price.";
            }

            if (orderName && orderName.value.trim()) message += "\nName: " + orderName.value.trim();
            if (orderNote && orderNote.value.trim()) message += "\nNote: " + orderNote.value.trim();
            sendOrder.setAttribute("href", "https://wa.me/" + business.whatsapp + "?text=" + encodeURIComponent(message));
        }
    }

    const drawer = document.getElementById("cart-drawer");
    function openCart() {
        if (!drawer) return;
        drawer.classList.add("is-open");
        drawer.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
        updateCart();
    }

    function closeCart() {
        if (!drawer) return;
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
    }

    const openButtons = document.querySelectorAll("[data-open-cart]");
    for (let i = 0; i < openButtons.length; i++) {
        openButtons[i].addEventListener("click", openCart);
    }

    const closeButtons = document.querySelectorAll("[data-close-cart]");
    for (let i = 0; i < closeButtons.length; i++) {
        closeButtons[i].addEventListener("click", closeCart);
    }

    function addCartRowEvents() {
        const plusButtons = document.querySelectorAll("[data-cart-plus]");
        const minusButtons = document.querySelectorAll("[data-cart-minus]");
        for (let i = 0; i < plusButtons.length; i++) {
            plusButtons[i].addEventListener("click", function () {
                changeCartQuantity(plusButtons[i].getAttribute("data-cart-plus"), 1);
            });
        }
        for (let i = 0; i < minusButtons.length; i++) {
            minusButtons[i].addEventListener("click", function () {
                changeCartQuantity(minusButtons[i].getAttribute("data-cart-minus"), -1);
            });
        }
    }

    const clearCartButton = document.getElementById("clear-cart");
    if (clearCartButton) {
        clearCartButton.addEventListener("click", function () {
            cart = [];
            updateCart();
            renderMenu();
            showToast("Your order has been cleared");
        });
    }

    const orderName = document.getElementById("order-name");
    const orderNote = document.getElementById("order-note");
    if (orderName) orderName.addEventListener("input", updateCart);
    if (orderNote) orderNote.addEventListener("input", updateCart);

    // Food category carousel. The text, dish photo and background change together.
    const counterSection = document.getElementById("counters");
    const counterKicker = document.getElementById("counter-kicker");
    const counterTitle = document.getElementById("counter-title");
    const counterHindi = document.getElementById("counter-hindi");
    const counterDescription = document.getElementById("counter-description");
    const counterImage = document.getElementById("counter-image");
    const counterWatermark = document.getElementById("counter-watermark");
    const counterCurrent = document.getElementById("counter-current");
    const counterLink = document.getElementById("counter-link");
    const counterTabs = document.querySelectorAll("#counter-tabs button[data-counter]");

    function chooseMenuCategory(category) {
        activeSearch = "";
        if (menuSearch) menuSearch.value = "";
        renderMenu();
        setActiveMenuLink(category);
        const targetCategory = document.getElementById("menu-category-" + category);
        const menuSection = document.getElementById("menu");
        if (targetCategory) {
            targetCategory.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (menuSection) {
            menuSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }

    function showCounter(index) {
        if (!counterSection || countersData.length === 0) return;

        activeCounter = (index + countersData.length) % countersData.length;
        const item = countersData[activeCounter];
        const themeNames = ["mithai", "namkeen", "north", "chinese", "tandoori"];

        function updateCounterContent() {
            for (let i = 0; i < themeNames.length; i++) {
                counterSection.classList.remove("theme-" + themeNames[i]);
            }
            counterSection.classList.add("theme-" + item.theme);

            counterKicker.textContent = item.kicker;
            counterTitle.textContent = item.title;
            counterHindi.textContent = item.hindi;
            counterDescription.textContent = item.description;
            counterWatermark.textContent = item.watermark;
            counterImage.setAttribute("src", item.image);
            counterImage.setAttribute("alt", item.alt);
            counterImage.classList.toggle("photo-image", item.photo === true);
            counterCurrent.textContent = String(activeCounter + 1).padStart(2, "0");
            counterLink.textContent = item.button + " ↗";
            counterLink.setAttribute("href", item.link);

            for (let i = 0; i < counterTabs.length; i++) {
                counterTabs[i].classList.toggle("active", i === activeCounter);
                counterTabs[i].setAttribute("aria-pressed", i === activeCounter ? "true" : "false");
            }
        }

        if (animationReady && !reducedMotion) {
            window.gsap.to([counterImage, counterTitle, counterHindi, counterDescription], {
                opacity: 0,
                y: 16,
                duration: 0.2,
                onComplete: function () {
                    updateCounterContent();
                    window.gsap.fromTo(
                        [counterImage, counterTitle, counterHindi, counterDescription],
                        { opacity: 0, y: -16 },
                        { opacity: 1, y: 0, duration: 0.48, stagger: 0.045, ease: "power3.out", clearProps: "transform" }
                    );
                }
            });
        } else {
            updateCounterContent();
        }
    }

    const counterPrev = document.getElementById("counter-prev");
    const counterNext = document.getElementById("counter-next");
    if (counterPrev) counterPrev.addEventListener("click", function () { showCounter(activeCounter - 1); });
    if (counterNext) counterNext.addEventListener("click", function () { showCounter(activeCounter + 1); });
    for (let i = 0; i < counterTabs.length; i++) {
        counterTabs[i].addEventListener("click", function () {
            showCounter(Number(counterTabs[i].getAttribute("data-counter")));
        });
    }

    if (counterLink) {
        counterLink.addEventListener("click", function (event) {
            event.preventDefault();
            chooseMenuCategory(countersData[activeCounter].menuCategory);
        });
    }

    // Swipe left or right over the dish visual to browse categories on touch screens.
    const counterVisual = document.getElementById("counter-visual");
    let counterTouchStart = null;
    if (counterVisual) {
        counterVisual.addEventListener("pointerdown", function (event) {
            counterTouchStart = event.clientX;
        });
        counterVisual.addEventListener("pointerup", function (event) {
            if (counterTouchStart === null) return;
            const movement = event.clientX - counterTouchStart;
            if (Math.abs(movement) > 55) {
                showCounter(activeCounter + (movement < 0 ? 1 : -1));
            }
            counterTouchStart = null;
        });
        counterVisual.addEventListener("pointercancel", function () {
            counterTouchStart = null;
        });
    }

    // Mithai deck: visitors can flick the gift boxes with arrows or a horizontal swipe.
    const deckStage = document.getElementById("deck-stage");
    const deckIndex = document.getElementById("deck-index");
    const deckTitle = document.getElementById("deck-title");
    const deckCaption = document.getElementById("deck-caption");
    let deckCards = [];
    let pointerStart = null;

    function buildDeck() {
        if (!deckStage) return;
        let html = "";
        for (let i = 0; i < giftData.length; i++) {
            html += `<div class="deck-card"><img src="${giftData[i].image}" alt="${giftData[i].alt}" draggable="false"></div>`;
        }
        deckStage.innerHTML = html;
        deckCards = deckStage.querySelectorAll(".deck-card");
        updateDeck(false);
    }

    function updateDeck(animate) {
        const current = giftData[activeGift];
        deckIndex.textContent = "0" + (activeGift + 1) + " / 0" + giftData.length;
        deckTitle.textContent = current.name;
        deckCaption.textContent = current.note;

        for (let i = 0; i < deckCards.length; i++) {
            const distance = (i - activeGift + giftData.length) % giftData.length;
            const x = distance * 34;
            const y = distance * -23;
            const rotation = distance === 0 ? -2 : distance === 1 ? 6 : -7;
            const scale = 1 - distance * 0.055;
            const opacity = distance < 3 ? 1 : 0;
            deckCards[i].style.zIndex = giftData.length - distance;
            if (animationReady && !reducedMotion && animate !== false) {
                window.gsap.to(deckCards[i], { x: x, y: y, rotation: rotation, scale: scale, autoAlpha: opacity, duration: 0.55, ease: "power3.out" });
            } else {
                deckCards[i].style.transform = "translate(" + x + "px, " + y + "px) rotate(" + rotation + "deg) scale(" + scale + ")";
                deckCards[i].style.opacity = opacity;
            }
        }
    }

    function moveDeck(direction) {
        activeGift = (activeGift + direction + giftData.length) % giftData.length;
        updateDeck(true);
    }

    buildDeck();
    const deckPrev = document.getElementById("deck-prev");
    const deckNext = document.getElementById("deck-next");
    if (deckPrev) deckPrev.addEventListener("click", function () { moveDeck(-1); });
    if (deckNext) deckNext.addEventListener("click", function () { moveDeck(1); });

    if (deckStage) {
        deckStage.addEventListener("pointerdown", function (event) {
            pointerStart = event.clientX;
            deckStage.classList.add("is-drag");
        });
        deckStage.addEventListener("pointerup", function (event) {
            if (pointerStart === null) return;
            const distance = event.clientX - pointerStart;
            deckStage.classList.remove("is-drag");
            if (distance < -45) moveDeck(1);
            if (distance > 45) moveDeck(-1);
            pointerStart = null;
        });
        deckStage.addEventListener("pointercancel", function () {
            pointerStart = null;
            deckStage.classList.remove("is-drag");
        });
        deckStage.addEventListener("keydown", function (event) {
            if (event.key === "ArrowRight") moveDeck(1);
            if (event.key === "ArrowLeft") moveDeck(-1);
        });
    }

    // Simple hover and pointer interaction for the hero product photograph.
    const heroDish = document.getElementById("hero-dish");
    if (heroDish && animationReady && !reducedMotion) {
        heroDish.addEventListener("pointermove", function (event) {
            const box = heroDish.getBoundingClientRect();
            const x = (event.clientX - box.left) / box.width - 0.5;
            const y = (event.clientY - box.top) / box.height - 0.5;
            window.gsap.to(heroDish, { rotation: 4 + x * 5, y: y * -12, duration: 0.35, ease: "power2.out" });
        });
        heroDish.addEventListener("pointerleave", function () {
            window.gsap.to(heroDish, { rotation: 4, y: 0, duration: 0.6, ease: "elastic.out(1, .5)" });
        });
    }

    // Animations are kept separate from the business logic above.
    function startVisualMotion() {
        if (!animationReady || reducedMotion) return;
        const gsap = window.gsap;
        gsap.registerPlugin(window.ScrollTrigger);

        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro.to(".loader-line i", { width: "100%", duration: 0.65 }, 0);
        intro.from(".hero-kicker", { y: 25, opacity: 0, duration: 0.65 }, 0.05);
        intro.from(".hero-line-top", { yPercent: 115, opacity: 0, duration: 1.05 }, 0.12);
        intro.from(".hero-line-bottom", { yPercent: 115, opacity: 0, duration: 1.1 }, 0.28);
        intro.from(".hero-dish", { y: 90, rotation: -9, scale: .86, opacity: 0, duration: 1.35 }, 0.2);
        intro.from(".hero-foot > *", { y: 24, opacity: 0, stagger: .12, duration: .75 }, 0.75);

        gsap.to(".hero-dish", { y: -18, rotation: 1, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(".hero-line-top", { xPercent: -5, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-line-bottom", { xPercent: 5, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
        gsap.to(".hero-dish", { yPercent: 18, rotation: 9, scale: 1.08, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

        gsap.from(".statement-text", { y: 85, opacity: 0, duration: 1.25, ease: "expo.out", scrollTrigger: { trigger: ".statement", start: "top 75%" } });
        gsap.from(".counter-topline > *", { y: 18, opacity: 0, stagger: .08, duration: .7, scrollTrigger: { trigger: ".counters", start: "top 75%" } });
        gsap.from(".counter-copy > *", { x: -35, opacity: 0, stagger: .1, duration: .85, ease: "power3.out", scrollTrigger: { trigger: ".counters", start: "top 70%" } });
        gsap.from(".counter-visual img", { x: 90, rotation: 4, scale: .94, opacity: 0, duration: 1.15, ease: "power3.out", scrollTrigger: { trigger: ".counter-visual", start: "top 75%" } });
        gsap.from(".counter-watermark", { x: 45, opacity: 0, duration: 1.1, ease: "power2.out", scrollTrigger: { trigger: ".counter-visual", start: "top 75%" } });
        gsap.from(".counter-controls", { y: 24, opacity: 0, duration: .75, scrollTrigger: { trigger: ".counters", start: "top 70%" } });
        gsap.from(".mithai-head > *", { y: 45, opacity: 0, stagger: .14, duration: .9, scrollTrigger: { trigger: ".mithai", start: "top 72%" } });
        gsap.from(".deck-card", { y: 100, rotation: (index) => (index - 1) * 12, opacity: 0, stagger: .13, duration: 1.15, ease: "back.out(1.4)", scrollTrigger: { trigger: ".deck", start: "top 78%" } });
        gsap.to(".mithai-ghost", { xPercent: -15, ease: "none", scrollTrigger: { trigger: ".mithai", start: "top bottom", end: "bottom top", scrub: true } });
        gsap.from(".menu-paper-top > *", { y: 35, opacity: 0, stagger: .12, duration: .8, scrollTrigger: { trigger: ".menu-section", start: "top 75%" } });
        gsap.from(".menu-card", { y: 55, rotationX: -2, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: ".menu-card-wrap", start: "top 82%" } });
        gsap.from(".menu-category-heading", { x: -24, opacity: 0, stagger: .08, duration: .65, scrollTrigger: { trigger: ".menu-paper-layout", start: "top 80%" } });
        gsap.from(".reviews-copy > *", { y: 35, opacity: 0, stagger: .12, duration: .8, scrollTrigger: { trigger: ".reviews", start: "top 75%" } });
        gsap.from(".rating-receipt", { x: 55, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: ".rating-receipt", start: "top 82%" } });
        gsap.from(".visit-copy > *", { y: 30, opacity: 0, stagger: .1, duration: .8, scrollTrigger: { trigger: ".visit", start: "top 75%" } });
        gsap.from(".visit-photo-wrap img", { clipPath: "inset(8% 8% 8% 8%)", duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ".visit-photo-wrap", start: "top 82%" } });
        gsap.from(".footer-sign", { y: 80, rotationX: -16, opacity: 0, duration: 1.2, ease: "back.out(1.2)", scrollTrigger: { trigger: ".footer", start: "top 85%" } });

        window.addEventListener("load", function () {
            window.ScrollTrigger.refresh();
        }, { once: true });
    }

    // Lightweight custom cursor for laptops and desktop computers only.
    function startCursor() {
        if (!animationReady || reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        const cursor = document.getElementById("custom-cursor");
        if (!cursor) return;
        window.addEventListener("pointermove", function (event) {
            window.gsap.to(cursor, { x: event.clientX, y: event.clientY, opacity: 1, duration: .18, ease: "power2.out" });
        });
        document.addEventListener("pointerleave", function () {
            window.gsap.to(cursor, { opacity: 0, duration: .2 });
        });
        const clickables = document.querySelectorAll("a, button");
        for (let i = 0; i < clickables.length; i++) {
            clickables[i].addEventListener("mouseenter", function () { window.gsap.to(cursor, { scale: 1.9, duration: .18 }); });
            clickables[i].addEventListener("mouseleave", function () { window.gsap.to(cursor, { scale: 1, duration: .18 }); });
        }
    }

    // Set up the page, then remove the loading screen even if GSAP does not load.
    function finishLoading() {
        const loader = document.getElementById("loader");
        if (loader) loader.classList.add("is-done");
        document.body.classList.remove("is-loading");
    }

    startVisualMotion();
    startCursor();
    updateCart();

    if (animationReady && !reducedMotion) {
        window.gsap.delayedCall(1.55, finishLoading);
    } else {
        setTimeout(finishLoading, 950);
    }

    // Safety net in case a third-party animation script is blocked.
    setTimeout(finishLoading, 4500);
});
