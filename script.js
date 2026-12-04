/* =========================================
   SJ SONS JEWELLERYS - INTERACTIVE LOGIC
   ========================================= */

// Replace with your actual store WhatsApp number (with country code 91)
const STORE_WHATSAPP_NUMBER = "919876543210";

document.addEventListener("DOMContentLoaded", () => {
    // 1. MOBILE MENU DRAWER
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const closeDrawerBtn = document.getElementById("closeDrawerBtn");
    const drawerBackdrop = document.getElementById("drawerBackdrop");
    const drawerLinks = document.querySelectorAll(".drawer-link");

    function openMenu() {
        mobileDrawer.classList.add("open");
        drawerBackdrop.classList.add("show");
    }

    function closeMenu() {
        mobileDrawer.classList.remove("open");
        drawerBackdrop.classList.remove("show");
    }

    if (hamburgerBtn) hamburgerBtn.addEventListener("click", openMenu);
    if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeMenu);
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => {
        closeMenu();
        closeWishlist();
    });

    drawerLinks.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // 2. SEARCH BAR TOGGLE & LIVE FILTER
    const searchToggleBtn = document.getElementById("searchToggleBtn");
    const searchBarOverlay = document.getElementById("searchBarOverlay");
    const closeSearchBtn = document.getElementById("closeSearchBtn");
    const searchInput = document.getElementById("jewellerySearchInput");
    const productCards = document.querySelectorAll(".product-card");
    const noSearchResults = document.getElementById("noSearchResults");

    if (searchToggleBtn) {
        searchToggleBtn.addEventListener("click", () => {
            searchBarOverlay.classList.toggle("active");
            if (searchBarOverlay.classList.contains("active")) {
                searchInput.focus();
            }
        });
    }

    if (closeSearchBtn) {
        closeSearchBtn.addEventListener("click", () => {
            searchBarOverlay.classList.remove("active");
            searchInput.value = "";
            filterProducts("");
        });
    }

    function filterProducts(query) {
        const term = query.toLowerCase().trim();
        let visibleCount = 0;

        productCards.forEach(card => {
            const name = card.getAttribute("data-name").toLowerCase();
            const category = card.getAttribute("data-category").toLowerCase();

            if (name.includes(term) || category.includes(term)) {
                card.style.display = "block";
                visibleCount++;
            } else {
                card.style.display = "none";
            }
        });

        if (noSearchResults) {
            noSearchResults.style.display = visibleCount === 0 ? "block" : "none";
        }
    }

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            filterProducts(e.target.value);
            // Smooth scroll to featured section if user starts typing
            if (e.target.value.length === 1) {
                document.getElementById("featured").scrollIntoView({ behavior: "smooth" });
            }
        });
    }

    // 3. WISHLIST FUNCTIONALITY (LocalStorage Supported)
    let wishlist = JSON.parse(localStorage.getItem("sjsons_wishlist")) || [];
    const wishlistOpenBtn = document.getElementById("wishlistOpenBtn");
    const bottomWishlistBtn = document.getElementById("bottomWishlistBtn");
    const wishlistDrawer = document.getElementById("wishlistDrawer");
    const closeWishlistBtn = document.getElementById("closeWishlistBtn");
    const wishlistCount = document.getElementById("wishlistCount");
    const wishlistItemsContainer = document.getElementById("wishlistItemsContainer");
    const sendWishlistWaBtn = document.getElementById("sendWishlistWaBtn");
    const wishlistBtns = document.querySelectorAll(".wishlist-btn");

    function openWishlist() {
        wishlistDrawer.classList.add("open");
        drawerBackdrop.classList.add("show");
    }

    function closeWishlist() {
        wishlistDrawer.classList.remove("open");
        drawerBackdrop.classList.remove("show");
    }

    if (wishlistOpenBtn) wishlistOpenBtn.addEventListener("click", openWishlist);
    if (bottomWishlistBtn) bottomWishlistBtn.addEventListener("click", openWishlist);
    if (closeWishlistBtn) closeWishlistBtn.addEventListener("click", closeWishlist);

    function updateWishlistUI() {
        localStorage.setItem("sjsons_wishlist", JSON.stringify(wishlist));
        wishlistCount.textContent = wishlist.length;

        // Update heart icons on cards
        wishlistBtns.forEach(btn => {
            const id = btn.getAttribute("data-id");
            const exists = wishlist.some(item => item.id === id);
            const icon = btn.querySelector("i");
            if (exists) {
                btn.classList.add("active");
                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");
            } else {
                btn.classList.remove("active");
                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");
            }
        });

        // Render items inside drawer
        if (wishlist.length === 0) {
            wishlistItemsContainer.innerHTML = `<p class="empty-wish">Your wishlist is currently empty.</p>`;
            return;
        }

        wishlistItemsContainer.innerHTML = wishlist.map(item => `
            <div class="wish-item-row">
                <img src="${item.img}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=150&q=80'">
                <div class="wish-item-info">
                    <h4>${item.name}</h4>
                    <span>${item.price}</span>
                </div>
                <button class="remove-wish-btn" onclick="removeFromWishlist('${item.id}')" title="Remove">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `).join("");
    }

    wishlistBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            const name = btn.getAttribute("data-name");
            const price = btn.getAttribute("data-price");
            const img = btn.getAttribute("data-img");

            const existingIndex = wishlist.findIndex(item => item.id === id);
            if (existingIndex > -1) {
                wishlist.splice(existingIndex, 1);
            } else {
                wishlist.push({ id, name, price, img });
            }
            updateWishlistUI();
        });
    });

    window.removeFromWishlist = function(id) {
        wishlist = wishlist.filter(item => item.id !== id);
        updateWishlistUI();
    };

    if (sendWishlistWaBtn) {
        sendWishlistWaBtn.addEventListener("click", () => {
            if (wishlist.length === 0) {
                alert("Please add some jewellery to your wishlist first!");
                return;
            }
            const itemsList = wishlist.map((item, idx) => `${idx + 1}. ${item.name} (${item.price})`).join("\n");
            const msg = `Hello SJ SONS JEWELLERYS, I am interested in these wishlisted items:\n\n${itemsList}`;
            window.open(`https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
        });
    }

    // Initialize Wishlist on load
    updateWishlistUI();

    // 4. CONTACT FORM TO WHATSAPP
    const waContactForm = document.getElementById("waContactForm");
    if (waContactForm) {
        waContactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("custName").value.trim();
            const phone = document.getElementById("custPhone").value.trim();
            const interest = document.getElementById("custInterest").value;
            const note = document.getElementById("custMsg").value.trim();

            const fullMsg = `Hello SJ SONS JEWELLERYS!\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Interested In:* ${interest}\n*Message:* ${note || "Please share details & prices."}`;
            window.open(`https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(fullMsg)}`, "_blank");
        });
    }
});

// 5. DIRECT PRODUCT WHATSAPP ENQUIRY
function enquireWhatsApp(productName, price) {
    const message = `Hello SJ SONS JEWELLERYS! I would like to enquire about:\n*Item:* ${productName}\n*Price:* ${price}\nPlease share availability and live details.`;
    window.open(`https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
}
