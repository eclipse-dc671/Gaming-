/* =========================================
   SJ SONS JEWELLERYS - ALL-IN-ONE SCRIPT
   ========================================= */

const WHATSAPP_GROUP_LINK = "https://chat.whatsapp.com/KnQb35X3sCjGV93muLNjyP?s=cl&p=a&iam=2";

function switchPage(pageId, clickedBtn = null) {
    document.querySelectorAll(".spa-page").forEach(page => page.classList.remove("active-page"));
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add("active-page");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (clickedBtn) {
        document.querySelectorAll(".desktop-nav .nav-link").forEach(btn => btn.classList.remove("active"));
        clickedBtn.classList.add("active");
    }
}

function closeMenu() {
    document.getElementById("mobileDrawer").classList.remove("open");
    document.getElementById("drawerBackdrop").classList.remove("show");
}

function closeBrandPopup() {
    document.getElementById("brandModalOverlay").classList.remove("show");
}

document.addEventListener("DOMContentLoaded", () => {
    // 1. MOBILE DRAWER
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const closeDrawerBtn = document.getElementById("closeDrawerBtn");
    const drawerBackdrop = document.getElementById("drawerBackdrop");

    if (hamburgerBtn) {
        hamburgerBtn.addEventListener("click", () => {
            mobileDrawer.classList.add("open");
            drawerBackdrop.classList.add("show");
        });
    }
    if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeMenu);
    if (drawerBackdrop) {
        drawerBackdrop.addEventListener("click", () => {
            closeMenu();
            document.getElementById("wishlistDrawer").classList.remove("open");
        });
    }

    // 2. GLOWING SHOP NAME POPUP
    const brandGlowTrigger = document.getElementById("brandGlowTrigger");
    const brandModalOverlay = document.getElementById("brandModalOverlay");
    const closeBrandModal = document.getElementById("closeBrandModal");

    if (brandGlowTrigger) brandGlowTrigger.addEventListener("click", () => brandModalOverlay.classList.add("show"));
    if (closeBrandModal) closeBrandModal.addEventListener("click", closeBrandPopup);

    // 3. 3D INWARD PRESS & GOLDEN GLOW ON CARDS
    function attachCardGlowEffect(card) {
        card.addEventListener("pointerdown", () => card.classList.add("card-pressed"));
        card.addEventListener("pointerup", () => setTimeout(() => card.classList.remove("card-pressed"), 220));
        card.addEventListener("pointerleave", () => card.classList.remove("card-pressed"));
    }
    document.querySelectorAll(".tilt-glow-card").forEach(attachCardGlowEffect);

    // 4. SEARCH FILTER
    const searchToggleBtn = document.getElementById("searchToggleBtn");
    const searchBarOverlay = document.getElementById("searchBarOverlay");
    const closeSearchBtn = document.getElementById("closeSearchBtn");
    const searchInput = document.getElementById("jewellerySearchInput");
    const productCards = document.querySelectorAll("#productGrid .product-card");
    const noSearchResults = document.getElementById("noSearchResults");

    if (searchToggleBtn) {
        searchToggleBtn.addEventListener("click", () => {
            switchPage("home-page");
            searchBarOverlay.classList.toggle("active");
            if (searchBarOverlay.classList.contains("active")) searchInput.focus();
        });
    }
    if (closeSearchBtn) {
        closeSearchBtn.addEventListener("click", () => {
            searchBarOverlay.classList.remove("active");
            searchInput.value = "";
            productCards.forEach(c => c.style.display = "block");
            if (noSearchResults) noSearchResults.style.display = "none";
        });
    }
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const term = e.target.value.toLowerCase().trim();
            let visible = 0;
            productCards.forEach(card => {
                const name = card.getAttribute("data-name").toLowerCase();
                const cat = card.getAttribute("data-category").toLowerCase();
                if (name.includes(term) || cat.includes(term)) {
                    card.style.display = "block";
                    visible++;
                } else {
                    card.style.display = "none";
                }
            });
            if (noSearchResults) noSearchResults.style.display = visible === 0 ? "block" : "none";
        });
    }

    // 5. GALLERY LIVE PHOTO PREVIEW
    const newStockPhotoInput = document.getElementById("newStockPhotoInput");
    const stockGalleryGrid = document.getElementById("stockGalleryGrid");

    if (newStockPhotoInput && stockGalleryGrid) {
        newStockPhotoInput.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(event) {
                const newCard = document.createElement("div");
                newCard.className = "product-card tilt-glow-card gallery-item";
                newCard.setAttribute("data-stock", "in-stock");
                newCard.innerHTML = `
                    <div class="product-img-wrap">
                        <span class="stock-badge new-stock"><i class="fa-solid fa-sparkles"></i> Just Added</span>
                        <img src="${event.target.result}" alt="New Stock Arrival">
                    </div>
                    <div class="product-info">
                        <h3>New Showroom Arrival</h3>
                        <p class="design-code">Status: Fresh Stock Available</p>
                        <a href="${WHATSAPP_GROUP_LINK}" target="_blank" class="btn-card-wa">
                            <i class="fa-brands fa-whatsapp"></i> Chat in Group
                        </a>
                    </div>
                `;
                stockGalleryGrid.prepend(newCard);
                attachCardGlowEffect(newCard);
            };
            reader.readAsDataURL(file);
        });
    }

    // 6. SAVED DESIGNS DRAWER
    let savedDesigns = JSON.parse(localStorage.getItem("sjsons_saved")) || [];
    const wishlistOpenBtn = document.getElementById("wishlistOpenBtn");
    const wishlistDrawer = document.getElementById("wishlistDrawer");
    const closeWishlistBtn = document.getElementById("closeWishlistBtn");
    const wishlistCount = document.getElementById("wishlistCount");
    const wishlistItemsContainer = document.getElementById("wishlistItemsContainer");
    const wishlistBtns = document.querySelectorAll(".wishlist-btn");

    if (wishlistOpenBtn) {
        wishlistOpenBtn.addEventListener("click", () => {
            wishlistDrawer.classList.add("open");
            drawerBackdrop.classList.add("show");
        });
    }
    if (closeWishlistBtn) {
        closeWishlistBtn.addEventListener("click", () => {
            wishlistDrawer.classList.remove("open");
            drawerBackdrop.classList.remove("show");
        });
    }

    function updateSavedUI() {
        localStorage.setItem("sjsons_saved", JSON.stringify(savedDesigns));
        wishlistCount.textContent = savedDesigns.length;
        wishlistBtns.forEach(btn => {
            const id = btn.getAttribute("data-id");
            const exists = savedDesigns.some(item => item.id === id);
            const icon = btn.querySelector("i");
            if (exists) {
                btn.classList.add("active");
                icon.classList.replace("fa-regular", "fa-solid");
            } else {
                btn.classList.remove("active");
                icon.classList.replace("fa-solid", "fa-regular");
            }
        });
        if (savedDesigns.length === 0) {
            wishlistItemsContainer.innerHTML = `<p class="empty-wish">No designs saved yet.</p>`;
            return;
        }
        wishlistItemsContainer.innerHTML = savedDesigns.map(item => `
            <div class="wish-item-row">
                <img src="${item.img}" alt="${item.name}">
                <div class="wish-item-info">
                    <h4>${item.name}</h4>
                    <span>Status: ${item.status}</span>
                </div>
                <button class="remove-wish-btn" onclick="removeSavedDesign('${item.id}')">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `).join("");
    }

    wishlistBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = btn.getAttribute("data-id");
            const name = btn.getAttribute("data-name");
            const status = btn.getAttribute("data-status");
            const img = btn.getAttribute("data-img");
            const idx = savedDesigns.findIndex(item => item.id === id);
            if (idx > -1) savedDesigns.splice(idx, 1);
            else savedDesigns.push({ id, name, status, img });
            updateSavedUI();
        });
    });

    window.removeSavedDesign = function(id) {
        savedDesigns = savedDesigns.filter(item => item.id !== id);
        updateSavedUI();
    };
    updateSavedUI();

    // 7. GUEST LOGIN SYSTEM (NO GMAIL)
    const guestNavBtn = document.getElementById("guestNavBtn");
    const guestNavText = document.getElementById("guestNavText");
    const guestModalOverlay = document.getElementById("guestModalOverlay");
    const closeGuestModal = document.getElementById("closeGuestModal");
    const tabLoginBtn = document.getElementById("tabLoginBtn");
    const tabRegisterBtn = document.getElementById("tabRegisterBtn");
    const guestLoginForm = document.getElementById("guestLoginForm");
    const guestRegisterForm = document.getElementById("guestRegisterForm");
    const guestProfileView = document.getElementById("guestProfileView");
    const guestTabs = document.querySelector(".guest-tabs");
    const loginErrorMsg = document.getElementById("loginErrorMsg");
    const loggedInUserName = document.getElementById("loggedInUserName");
    const guestLogoutBtn = document.getElementById("guestLogoutBtn");

    function updateGuestUI() {
        const activeUser = JSON.parse(localStorage.getItem("sjsons_active_guest"));
        if (activeUser) {
            guestNavText.textContent = activeUser.username;
            guestLoginForm.style.display = "none";
            guestRegisterForm.style.display = "none";
            guestTabs.style.display = "none";
            guestProfileView.style.display = "block";
            loggedInUserName.textContent = `Welcome, ${activeUser.username}!`;
        } else {
            guestNavText.textContent = "Login";
            guestTabs.style.display = "flex";
            guestProfileView.style.display = "none";
            showLoginTab();
        }
    }

    function showLoginTab() {
        tabLoginBtn.classList.add("active");
        tabRegisterBtn.classList.remove("active");
        guestLoginForm.style.display = "block";
        guestRegisterForm.style.display = "none";
        loginErrorMsg.textContent = "";
    }

    function showRegisterTab() {
        tabRegisterBtn.classList.add("active");
        tabLoginBtn.classList.remove("active");
        guestRegisterForm.style.display = "block";
        guestLoginForm.style.display = "none";
        loginErrorMsg.textContent = "";
    }

    if (guestNavBtn) guestNavBtn.addEventListener("click", () => { updateGuestUI(); guestModalOverlay.classList.add("show"); });
    if (closeGuestModal) closeGuestModal.addEventListener("click", () => guestModalOverlay.classList.remove("show"));
    if (tabLoginBtn) tabLoginBtn.addEventListener("click", showLoginTab);
    if (tabRegisterBtn) tabRegisterBtn.addEventListener("click", showRegisterTab);

    if (guestRegisterForm) {
        guestRegisterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const username = document.getElementById("regUser").value.trim();
            const password = document.getElementById("regPass").value.trim();
            if (!username || !password) return;
            const guestData = { username, password };
            localStorage.setItem("sjsons_saved_guest", JSON.stringify(guestData));
            localStorage.setItem("sjsons_active_guest", JSON.stringify(guestData));
            guestRegisterForm.reset();
            updateGuestUI();
        });
    }

    if (guestLoginForm) {
        guestLoginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const inputUser = document.getElementById("loginUser").value.trim();
            const inputPass = document.getElementById("loginPass").value.trim();
            const savedGuest = JSON.parse(localStorage.getItem("sjsons_saved_guest"));
            if (!savedGuest) {
                loginErrorMsg.textContent = "No guest ID found! Click 'Create Guest ID' first.";
                return;
            }
            if (inputUser.toLowerCase() === savedGuest.username.toLowerCase() && inputPass === savedGuest.password) {
                localStorage.setItem("sjsons_active_guest", JSON.stringify(savedGuest));
                guestLoginForm.reset();
                updateGuestUI();
            } else {
                loginErrorMsg.textContent = "Wrong Name or Password! Enter the password you created.";
            }
        });
    }

    if (guestLogoutBtn) {
        guestLogoutBtn.addEventListener("click", () => {
            localStorage.removeItem("sjsons_active_guest");
            updateGuestUI();
        });
    }
    updateGuestUI();
});

function filterGallery(status, btn) {
    document.querySelectorAll(".g-filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".gallery-item").forEach(item => {
        item.style.display = (status === "all" || item.getAttribute("data-stock") === status) ? "block" : "none";
    });
}
