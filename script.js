const thumbnails = document.querySelectorAll(".thumbnail");
const mainImage = document.getElementById("main-image");

thumbnails.forEach(function (thumbnail) {

    thumbnail.addEventListener("mouseenter", function () {

        mainImage.src = thumbnail.src;

        thumbnails.forEach(function (image) {
            image.classList.remove("active");
        });

        thumbnail.classList.add("active");

    });

});
// Image zoom

const zoomArea = document.querySelector(".image-zoom-area");
const lens = document.getElementById("zoom-lens");
const zoomResult = document.getElementById("zoom-result");

const zoomLevel = 3.2;

zoomArea.addEventListener("mousemove", function (event) {

    lens.style.display = "block";
    zoomResult.style.display = "block";

    const rect = mainImage.getBoundingClientRect();
    // Position the zoom window over the middle section

const detailsRect = document
    .querySelector(".product-details")
    .getBoundingClientRect();

const navbarRect = document
    .querySelector(".navbar")
    .getBoundingClientRect();

zoomResult.style.left = detailsRect.left + "px";

const relatedRect = document
    .querySelector(".related-products")
    .getBoundingClientRect();

const zoomHeight = rect.height + 20;

const normalTop = Math.max(rect.top, navbarRect.bottom, 0);

const maxTop = relatedRect.top - zoomHeight - 16;

zoomResult.style.top =
    Math.min(normalTop, maxTop) + "px";

zoomResult.style.width = detailsRect.width + "px";

    // Calculate the actual displayed image size
    const scale = Math.min(
        rect.width / mainImage.naturalWidth,
        rect.height / mainImage.naturalHeight
    );

    const imageWidth = mainImage.naturalWidth * scale;
    const imageHeight = mainImage.naturalHeight * scale;

    const offsetX = (rect.width - imageWidth) / 2;
    const offsetY = (rect.height - imageHeight) / 2;

    zoomResult.style.height = rect.height + 20 + "px";

    // Calculate the rectangle size
    const lensWidth = zoomResult.clientWidth / zoomLevel;
    const lensHeight = zoomResult.clientHeight / zoomLevel;

    lens.style.width = lensWidth + "px";
    lens.style.height = lensHeight + "px";

    // Calculate the mouse position
    let x = event.clientX - rect.left - offsetX - lensWidth / 2;
    let y = event.clientY - rect.top - offsetY - lensHeight / 2;

    // Keep the rectangle inside the image
    x = Math.max(0, Math.min(x, imageWidth - lensWidth));
    y = Math.max(0, Math.min(y, imageHeight - lensHeight));

    lens.style.left = x + offsetX + "px";
    lens.style.top = y + offsetY + "px";

    // Display the magnified image
    zoomResult.style.backgroundImage =
        `url("${mainImage.src}")`;

    zoomResult.style.backgroundSize =
        `${imageWidth * zoomLevel}px ${imageHeight * zoomLevel}px`;

    zoomResult.style.backgroundPosition =
        `-${x * zoomLevel}px -${y * zoomLevel}px`;

});

// Hide the zoom when the mouse leaves

zoomArea.addEventListener("mouseleave", function () {
if (!zoomArea.matches(":hover")) {
        lens.style.display = "none";
        zoomResult.style.display = "none";
    }
});
// Product rating popup

const ratingWrapper = document.querySelector(".rating-wrapper");
const ratingTrigger = document.querySelector(".rating-trigger");
const ratingPopup = document.querySelector(".rating-popup");
const closeRating = document.querySelector(".close-rating");

function showRating() {
    ratingPopup.hidden = false;
    ratingTrigger.setAttribute("aria-expanded", "true");
}

function hideRating() {
    ratingPopup.hidden = true;
    ratingTrigger.setAttribute("aria-expanded", "false");
}

// Open when hovering

ratingWrapper.addEventListener("mouseenter", showRating);

// Close when leaving

ratingWrapper.addEventListener("mouseleave", hideRating);

// Open when clicking the stars

ratingTrigger.addEventListener("click", showRating);

// Close when clicking X

closeRating.addEventListener("click", hideRating);

// Close when pressing Escape

ratingWrapper.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        hideRating();
        ratingTrigger.focus();
    }
});
// Product configuration selection

const setOptions = document.querySelectorAll(".set-option");
const selectedSet = document.getElementById("selected-set");

setOptions.forEach(function (option) {

    option.addEventListener("click", function () {

        setOptions.forEach(function (item) {
            item.classList.remove("selected");
            item.setAttribute("aria-pressed", "false");
        });

        option.classList.add("selected");
        option.setAttribute("aria-pressed", "true");

        selectedSet.textContent =
            "16” | AI 7 445 | " + option.dataset.ram;

    });

});
// Expand and collapse product specifications

const seeMore = document.getElementById("see-more");
const seeMoreText = document.getElementById("see-more-text");
const extraSpecs = document.querySelectorAll(".extra-spec");

let isExpanded = false;

seeMore.addEventListener("click", function () {

    isExpanded = !isExpanded;

    extraSpecs.forEach(function (spec) {
        spec.hidden = !isExpanded;
    });

    if (isExpanded) {
        seeMoreText.textContent = "See less";
        seeMore.classList.add("expanded");
    } else {
        seeMoreText.textContent = "See more";
        seeMore.classList.remove("expanded");
    }

    seeMore.setAttribute("aria-expanded", isExpanded);

});
// HP advertisement video

const hpVideo = document.getElementById("hp-ad-video");
const hpPlayPause = document.getElementById("hp-play-pause");

// Play or pause the video

hpPlayPause.addEventListener("click", function () {

    if (hpVideo.paused) {
        hpVideo.play();
    } else {
        hpVideo.pause();
    }

});

// Change the button when the video plays

hpVideo.addEventListener("play", function () {

    hpPlayPause.textContent = "❚❚";
    hpPlayPause.setAttribute("aria-label", "Pause video");

});

// Change the button when the video pauses

hpVideo.addEventListener("pause", function () {

    hpPlayPause.textContent = "▶";
    hpPlayPause.setAttribute("aria-label", "Play video");

});
// Show navigation bar when scrolling up

const navbar = document.querySelector(".navbar");
const pageHeader = document.querySelector("header");

let lastScrollY = window.scrollY;

pageHeader.style.setProperty(
    "--navbar-height",
    navbar.offsetHeight + "px"
);

window.addEventListener("scroll", function () {

    if (!zoomArea.matches(":hover")) {

        lens.style.display = "none";
        zoomResult.style.display = "none";

    } else if (zoomResult.style.display === "block") {

        const rect = mainImage.getBoundingClientRect();

        const relatedRect = document
            .querySelector(".related-products")
            .getBoundingClientRect();

        const navbarRect = document
            .querySelector(".navbar")
            .getBoundingClientRect();

        const normalTop = Math.max(
            rect.top, navbarRect.bottom, 0
        );

        const maxTop =
            relatedRect.top - zoomResult.offsetHeight - 16;

        zoomResult.style.top =
            Math.min(normalTop, maxTop) + "px";

    }

});
// Show and hide navigation bar when scrolling

window.addEventListener("scroll", function () {

    const currentScrollY = window.scrollY;

    if (pageHeader.getBoundingClientRect().bottom >= 0) {

        pageHeader.classList.remove("scrolled");
        navbar.classList.remove("floating", "visible");

    } else {

        pageHeader.classList.add("scrolled");
        navbar.classList.add("floating");

        if (currentScrollY < lastScrollY) {
            navbar.classList.add("visible");
        } else if (currentScrollY > lastScrollY) {
            navbar.classList.remove("visible");
        }

    }

    lastScrollY = currentScrollY;

});
// Related products data

const relatedProducts = [
    {
        image: "https://m.media-amazon.com/images/I/71A8jfIggPL._AC_UF480,480_SR480,480_.jpg",
        title: "K&F CONCEPT Microfiber Cleaning Cloths Grey X20, High-Efficiency Cleaning | Vacuum P...",
        rating: 4.5,
        reviews: "47",
        price: "83.77",
        climate: true
    },
    {
        image: "https://m.media-amazon.com/images/I/71GhGH3GBLL._AC_UF480,480_SR480,480_.jpg",
        title: "100W USB-C Laptop Charger for Asus Rog Zenbook Vivobook A20-100P1A | Compatible...",
        rating: 4.5,
        reviews: "52",
        price: "90.76"
    },
    {
        image: "https://m.media-amazon.com/images/I/613KIglan4L._AC_UF480,480_SR480,480_.jpg",
        title: "Superer 65W Laptop Charger for ASUS VivoBook ZenBook, Chromebook | Round...",
        rating: 4.5,
        reviews: "4,689",
        price: "66.31",
        discount: "-5%",
        typical: "69.46"
    },
    {
        image: "https://m.media-amazon.com/images/I/719YytayNrL._AC_UF480,480_SR480,480_.jpg",
        title: "K&F CONCEPT Extra Large Microfiber Cleaning Cloths X4, for TV, Eyeglasses",
        rating: 4.5,
        reviews: "247",
        price: "59.33",
        climate: true
    },
    {
        image: "https://m.media-amazon.com/images/I/517EMbNLI2L._AC_UF480,480_SR480,480_.jpg",
        title: "200W Charger Compatible with Asus TUF Dash F15 FX516 FX517 ROG Zephyrus...",
        rating: 5,
        reviews: "2",
        price: "160.60",
        discount: "-16%",
        typical: "192.02"
    },
    {
        image: "https://m.media-amazon.com/images/I/81-UxvwNPsL._AC_UF480,480_SR480,480_.jpg",
        title: 'UPERFECT OLED Portable Monitor, 16" 3K 120Hz 0.1ms Portable Gaming Monitor |...',
        rating: 4.5,
        reviews: "2,588",
        price: "1,745.96",
        shortDelivery: true
    },
    {
        image: "https://m.media-amazon.com/images/I/61Z3PyEgwrL._AC_UF480,480_SR480,480_.jpg",
        title: "150W Laptop Charger Compatible with ASUS ROG Strix G531G G531GT GL531G | 20V...",
        rating: 4,
        reviews: "19",
        price: "125.68"
    }
];
// Related products carousel

const relatedList = document.getElementById("related-list");
const relatedPage = document.getElementById("related-page");
const relatedPrev = document.getElementById("related-prev");
const relatedNext = document.getElementById("related-next");

const productsPerPage = 7;

let currentRelatedPage = 0;

function displayRelatedProducts() {

    const totalPages = Math.ceil(
        relatedProducts.length / productsPerPage
    );

    const start = currentRelatedPage * productsPerPage;
    const end = start + productsPerPage;

    const visibleProducts = relatedProducts.slice(start, end);

    relatedList.innerHTML = "";

    visibleProducts.forEach(function (product) {

        const priceParts = product.price.split(".");

        relatedList.innerHTML += `
            <article class="related-card">

                <a href="#">
                    <img src="${product.image}"
                         class="related-image"
                         alt="${product.title}">
                </a>

                <a href="#" class="related-title">
                    ${product.title}
                </a>

                <div class="related-rating">

                    <span class="related-stars"
                          style="--rating: ${product.rating / 5 * 100}%">
                    </span>

                    <span class="related-rating-count">
                        ${product.reviews}
                    </span>

                </div>

                <div class="related-price-row">

                    ${product.discount ? `
                        <span class="related-discount">
                            ${product.discount}
                        </span>
                    ` : ""}

                    <span class="related-price">
                        <sup>ILS</sup>${priceParts[0]}<sup>${priceParts[1]}</sup>
                    </span>

                </div>

                ${product.typical ? `
                    <div class="related-typical">
                        Typical: <del>ILS${product.typical}</del>
                    </div>
                ` : ""}

                <div class="related-delivery">
                    FREE delivery <strong>Wed, Dec 30</strong>
                    <br>
                    ${product.shortDelivery
                        ? "to Israel"
                        : "to Israel on $49 (ILS 171.11) of eligible items"}
                </div>

                ${product.climate ? `
                    <div class="related-climate">
                        ♧ Climate Pledge Friendly
                    </div>
                ` : ""}

            </article>
        `;

    });



}

displayRelatedProducts();
// Next carousel page

relatedNext.addEventListener("click", function () {

    const totalPages = Math.ceil(
        relatedProducts.length / productsPerPage
    );

    if (currentRelatedPage < totalPages - 1) {
        currentRelatedPage++;
        displayRelatedProducts();
    }

});

// Previous carousel page

relatedPrev.addEventListener("click", function () {

    if (currentRelatedPage > 0) {
        currentRelatedPage--;
        displayRelatedProducts();
    }

});

// Top rated similar items

const similarProducts = [
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/51RJskKPMJL._AC_UL165_SR165,165_.jpg",
        title: "Asus Vivobook E203MA Thin and Lightweight 11.6” HD Laptop, Intel Celeron N4000 Processor, 4GB RAM, 64GB eMMC Storage, 802.11AC Wi-...",
        rating: 4,
        reviews: "841",
        offers: 8,
        price: "578.42"
    },
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/710suYuVbLL._AC_UL165_SR165,165_.jpg",
        title: "ASUS VivoBook 17 F712DA Thin and Light Laptop, 17.3” HD+, Intel Core i5-8265U Processor, 8GB DDR4 RAM, 128GB SSD + 1TB HDD, Windo...",
        rating: 4,
        reviews: "122",
        offers: 5,
        price: "1,365.62"
    },
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/61+bpsP-RyL._AC_UL165_SR165,165_.jpg",
        title: 'ASUS VivoBook F412DA 14" Laptop - AMD Ryzen 3 3250U 3.5GHz - 1080p 8GB DDR4 RAM 256GB SATA SSD Backlit Chiclet Keyboard Windows 10',
        rating: 4,
        reviews: "114",
        offers: 7,
        price: "855.61"
    },
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/617aw516PLL._AC_UL165_SR165,165_.jpg",
        title: 'ASUS VivoBook 14 Slim Laptop Computer, 14" IPS FHD Display, Intel Core i3-1115G4 Processor, 4GB DDR4, 128GB PCIe SSD, Fingerprint Reader...',
        rating: 4.5,
        reviews: "850",
        offers: 6,
        price: "783.77"
    },
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/61paiQ9NuDL._AC_UL165_SR165,165_.jpg",
        title: "ASUSF ASUS VivoBook S15 S533 Thin and Light Laptop, 15.6” FHD Display, Intel Core i5-1135G7 Processor, 8GB DDR4 RAM, 512GB PCI...",
        rating: 4.5,
        reviews: "298",
        offers: 3,
        price: "2,943.40"
    },
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/71TfjqvF4YL._AC_UL165_SR165,165_.jpg",
        title: "ASUS Vivobook Go 15.6” FHD Slim Laptop, AMD Ryzen 3 7320U Quad Core Processor, 8GB DDR5 RAM, 128GB SSD, Windows 11 Home, Fas...",
        rating: 4.5,
        reviews: "831",
        offers: 2,
        price: "1,091.81",
        sustainability: true
    },
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/81Hsrx2fnTL._AC_UL165_SR165,165_.jpg",
        title: "ASUS VivoBook 15.6” FHD Laptop, AMD Quad Core R5-3500U, GeForce GTX 1050 Graphics, 8GB DDR4 RAM, 512GB PCIe SSD, Windows 10 Hom...",
        rating: 4.5,
        reviews: "155",
        offers: 2,
        price: "2,703.82"
    }
];
// Similar products carousel

const similarList = document.getElementById("similar-list");
const similarPage = document.getElementById("similar-page");
const similarPrev = document.getElementById("similar-prev");
const similarNext = document.getElementById("similar-next");

let currentSimilarPage = 0;

function displaySimilarProducts() {

    const start = currentSimilarPage * 7;
    const end = start + 7;

    const visibleProducts = similarProducts.slice(start, end);

    similarList.innerHTML = "";

    visibleProducts.forEach(function (product) {

        const priceParts = product.price.split(".");

        similarList.innerHTML += `
            <article class="related-card">

                <a href="#">
                    <img src="${product.image}"
                         class="related-image"
                         alt="ASUS Laptop">
                </a>

                <a href="#" class="related-title">
                    ${product.title}
                </a>

                <div class="related-rating">

                    <span class="related-stars"
                          style="--rating: ${product.rating / 5 * 100}%">
                    </span>

                    <span class="related-rating-count">
                        ${product.reviews}
                    </span>

                </div>

                <div class="similar-offers">

                    <span>${product.offers} offers from</span>

                    <span class="related-price">
                        <sup>ILS</sup>${priceParts[0]}<sup>${priceParts[1]}</sup>
                    </span>

                </div>

                ${product.sustainability ? `
                    <div class="similar-sustainability">

                        <span class="sustainability-leaf">♧</span>

                        <span>1 sustainability feature</span>

                        <span class="sustainability-arrow"></span>

                    </div>
                ` : ""}

            </article>
        `;

    });

    similarPage.textContent =
        `Page ${currentSimilarPage + 1} of 2`;

}

displaySimilarProducts();
// Next page

similarNext.addEventListener("click", function () {

    const totalPages = Math.ceil(similarProducts.length / 7);

    if (currentSimilarPage < totalPages - 1) {
        currentSimilarPage++;
        displaySimilarProducts();
    }

});

// Previous page

similarPrev.addEventListener("click", function () {

    if (currentSimilarPage > 0) {
        currentSimilarPage--;
        displaySimilarProducts();
    }

});

// Recent shopping trends data

const trendingProducts = [
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/71AZ8zfD84L._AC_UL165_SR165,165_.jpg",
        title: "ASUS Vivobook S16 Laptop (2026), Copilot+ PC, 16” 16:10 WUXGA OLED Display Display, Snapdragon® X2 Elite Processor, Adreno™ GP...",
        rating: 5,
        reviews: "7",
        offers: 12,
        price: "2,918.58"
    },
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/81xR56KsGRL._AC_UL165_SR165,165_.jpg",
        title: 'ASUS Vivobook S16 AI PC Laptop | 16" 2.8k OLED 120Hz | Intel Core Ultra 9 285H | 32GB RAM 1TB SSD | RGB Backlit for Creator Designer Busin...',
        rating: 4,
        reviews: "37",
        offers: 2,
        price: "5,130.47"
    },
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/61DaEvf3ktL._AC_UL165_SR165,165_.jpg",
        title: "ASUS Vivobook 16 2K Laptop,Intel Core 9 270H(>i9-13900H),Windows 11 Pro | PCONLINE Customized 16GB/40GB RAM,...",
        rating: 5,
        reviews: "9",
        offers: 2,
        price: "3,419.17"
    },
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/51g6igd3K1L._AC_UL165_SR165,165_.jpg",
        title: 'ASUS Vivobook S 16 AI Copilot+ PC Laptop: AMD Ryzen AI 9 365, 15.6" OLED 3.2K 120Hz Display, 32GB 7500MHz RAM, 1TB SSD, AMD...',
        rating: 3.5,
        reviews: "11",
        offers: 1,
        price: "5,749.92",
        sustainability: true
    },
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/718qfh1z6GL._AC_UL165_SR165,165_.jpg",
        title: "ASUS Vivobook S14 Laptop (2026), Copilot+ PC, 14” 16:10 WUXGA OLED Display, Intel® Core™ Ultra 7 355 Processor, Intel®...",
        rating: 4.5,
        reviews: "3",
        offers: 2,
        price: "3,251.12"
    },
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/71kyi296+RL._AC_UL165_SR165,165_.jpg",
        title: 'Lenovo IdeaPad Pro 5-2025 - 16" OLED 2880 x 1800 120Hz Display - 16GB Memory - 1 TB Storage - Ryzen AI 7 350 - NVIDIA GeForce...',
        rating: 4,
        reviews: "45",
        offers: 6,
        price: "4,445.95"
    },
    {
        image: "https://images-na.ssl-images-amazon.com/images/I/71QLzak71KL._AC_UL165_SR165,165_.jpg",
        title: "ASUS Vivobook 17 Laptop - 17.3” FHD Display - Intel® Core™ 3 100U - 8GB RAM - 512GB SSD - Windows 11 Home - Quiet Blue - F1704VA...",
        rating: 4,
        reviews: "21",
        offers: 4,
        price: "1,574.36"
    }
];
// Recent shopping trends carousel

const trendingList = document.getElementById("trending-list");
const trendingPage = document.getElementById("trending-page");
const trendingPrev = document.getElementById("trending-prev");
const trendingNext = document.getElementById("trending-next");

let currentTrendingPage = 0;

function displayTrendingProducts() {

    const start = currentTrendingPage * 7;
    const end = start + 7;

    const visibleProducts = trendingProducts.slice(start, end);

    trendingList.innerHTML = "";

    visibleProducts.forEach(function (product) {

        const priceParts = product.price.split(".");

        trendingList.innerHTML += `
            <article class="related-card">

                <a href="#">
                    <img src="${product.image}"
                         class="related-image"
                         alt="Laptop">
                </a>

                <a href="#" class="related-title">
                    ${product.title}
                </a>

                <div class="related-rating">

                    <span class="related-stars"
                          style="--rating: ${product.rating / 5 * 100}%">
                    </span>

                    <span class="related-rating-count">
                        ${product.reviews}
                    </span>

                </div>

                <div class="similar-offers">

                    <span>
                        ${product.offers}
                        ${product.offers === 1 ? "offer" : "offers"} from
                    </span>

                    <span class="related-price">
                        <sup>ILS</sup>${priceParts[0]}<sup>${priceParts[1]}</sup>
                    </span>

                </div>

                ${product.sustainability ? `
                    <div class="similar-sustainability">

                        <span class="sustainability-leaf">♧</span>

                        <span>1 sustainability feature</span>

                        <span class="sustainability-arrow"></span>

                    </div>
                ` : ""}

            </article>
        `;

    });

    trendingPage.textContent =
        `Page ${currentTrendingPage + 1} of 6`;

}

displayTrendingProducts();
// Next trending page

trendingNext.addEventListener("click", function () {

    const totalPages = Math.ceil(trendingProducts.length / 7);

    if (currentTrendingPage < totalPages - 1) {
        currentTrendingPage++;
        displayTrendingProducts();
    }

});

// Previous trending page

trendingPrev.addEventListener("click", function () {

    if (currentTrendingPage > 0) {
        currentTrendingPage--;
        displayTrendingProducts();
    }

});
const backToTop = document.getElementById("back-to-top");

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});