/* =========================================
   SJ SONS JEWELLERYS - SHOWROOM INTERACTIONS
   ========================================= */

const STORE_WHATSAPP_NUMBER = "919876543210";

// 1. MULTI-PAGE NAVIGATION (NO-SCROLL SPA)
function switchPage(pageId, clickedBtn = null) {
    document.querySelectorAll(".spa-page").forEach(page => {
        page.classList.remove("active-page");
    });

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
    // 2. MOBILE DRAWER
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

    // 3. GLOWING SHOP NAME CLICK EFFECT
    const brandGlowTrigger = document.getElementById("brandGlowTrigger");
    const brandModalOverlay = document.getElementById("brandModalOverlay");
    const closeBrandModal = document.getElementById("closeBrandModal");

    if (brandGlowTrigger) {
        brandGlowTrigger.addEventListener("click", () => {
            brandModalOverlay.classList.add("show");
        });
    }
    if (closeBrandModal) closeBrandModal.addEventListener("click", closeBrandPopup);

    // 4. 3D INWARD PRESS & GOLDEN GLOW ON CARD CLICK/TOUCH
    function attachCardGlowEffect(card) {
        card.addEventListener("pointerdown", () => {
            card.classList.add("card-pressed");
        });
        card.addEventListener("pointerup", () => {
            setTimeout(() => card.classList.remove("card-pressed"), 220);
        });
        card.addEventListener("pointerleave", () => {
            card.classList.remove("card-pressed");
        });
    }

    document.querySelectorAll(".tilt-glow-card").forEach(attachCardGlowEffect);

    // 5. LIVE SEARCH FILTER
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

    // 6. GALLERY LIVE NEW PHOTO PREVIEW UPLOADER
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
                        <button class="btn-card-wa" onclick="enquireWhatsApp('New Showroom Arrival', 'Fresh Stock')">
                            <i class="fa-brands fa-whatsapp"></i> Enquire This Piece
                        </button>
                    </div>
                `;
                stockGalleryGrid.prepend(newCard);
                attachCardGlowEffect(newCard);
            };
            reader.readAsDataURL(file);
        });
    }

    // 7. SAVED DESIGNS (SHORTLIST)
    let savedDesigns = JSON.parse(localStorage.getItem("sjsons_saved")) || [];
    const wishlistOpenBtn = document.getElementById("wishlistOpenBtn");
    const wishlistDrawer = document.getElementById("wishlistDrawer");
    const closeWishlistBtn = document.getElementById("closeWishlistBtn");
    const wishlistCount = document.getElementById("wishlistCount");
    const wishlistItemsContainer = document.getElementById("wishlistItemsContainer");
    const sendWishlistWaBtn = document.getElementById("sendWishlistWaBtn");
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

    if (sendWishlistWaBtn) {
        sendWishlistWaBtn.addEventListener("click", () => {
            if (savedDesigns.length === 0) {
                alert("Please save at least one design first!");
                return;
            }
            const list = savedDesigns.map((item, i) => `${i + 1}. ${item.name} (${item.status})`).join("\n");
            const msg = `Hello SJ SONS JEWELLERYS! I want to check showroom availability for these designs:\n\n${list}`;
            window.open(`https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
        });
    }

    updateSavedUI();

    // 8. CONTACT FORM TO WHATSAPP
    const waContactForm = document.getElementById("waContactForm");
    if (waContactForm) {
        waContactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("custName").value.trim();
            const phone = document.getElementById("custPhone").value.trim();
            const interest = document.getElementById("custInterest").value;
            const note = document.getElementById("custMsg").value.trim();

            const msg = `Hello SJ SONS JEWELLERYS!\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Enquiry Type:* ${interest}\n*Details:* ${note || "Please confirm stock availability."}`;
            window.open(`https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
        });
    }
});

// 9. GALLERY STOCK FILTER
function filterGallery(status, btn) {
    document.querySelectorAll(".g-filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".gallery-item").forEach(item => {
        if (status === "all" || item.getAttribute("data-stock") === status) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

// 10. WHATSAPP STOCK AVAILABILITY CHECK
function enquireWhatsApp(designName, stockStatus) {
    const msg = `Hello SJ SONS JEWELLERYS! I saw this design on your website:\n*Design:* ${designName}\n*Status:* ${stockStatus}\nPlease let me know if it is available at the showroom.`;
    window.open(`https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}
