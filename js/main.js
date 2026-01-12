const products = [
    {
        id: 1,
        name: "Syltherine",
        description: "Stylish cafe chair",
        price: "Rp 2.500.000",
        oldPrice: "Rp 3.500.000",
        discount: "-30%",
        image: "images/product_1.png"
    },
    {
        id: 2,
        name: "Leviosa",
        description: "Stylish cafe chair",
        price: "Rp 2.500.000",
        image: "images/product_2.png"
    },
    {
        id: 3,
        name: "Lolito",
        description: "Luxury big sofa",
        price: "Rp 7.000.000",
        oldPrice: "Rp 14.000.000",
        discount: "-50%",
        image: "images/product_3.png"
    },
    {
        id: 4,
        name: "Respira",
        description: "Outdoor bar table and stool",
        price: "Rp 500.000",
        isNew: true,
        image: "images/product_4.png"
    },
    {
        id: 5,
        name: "Grifo",
        description: "Night lamp",
        price: "Rp 1.500.000",
        image: "images/product_1.png"
    },
    {
        id: 6,
        name: "Muggo",
        description: "Small basket",
        price: "Rp 150.000",
        isNew: true,
        image: "images/product_2.png"
    },
    {
        id: 7,
        name: "Pingky",
        description: "Cute bed set",
        price: "Rp 7.000.000",
        oldPrice: "Rp 14.000.000",
        discount: "-50%",
        image: "images/product_3.png"
    },
    {
        id: 8,
        name: "Potty",
        description: "Minimalist flower pot",
        price: "Rp 500.000",
        isNew: true,
        image: "images/product_4.png"
    }
];

function createProductCard(product, isShopPage = false) {
    const imgPath = isShopPage ? `../${product.image}` : product.image;
    return `
        <div class="col-6 col-md-4 col-lg-3">
            <div class="product-card">
                <div class="product-image-container">
                    <img src="${imgPath}" alt="${product.name}">
                    ${product.discount ? `<div class="badge-round badge-discount">${product.discount}</div>` : ""}
                    ${product.isNew ? `<div class="badge-round badge-new">New</div>` : ""}
                    <div class="product-overlay">
                        <button class="btn btn-white text-primary fw-bold px-4 mb-3 rounded-0 bg-white">Add to cart</button>
                        <div class="overlay-actions">
                            <a href="#"><i class="fa-solid fa-share-nodes"></i> Share</a>
                            <a href="#"><i class="fa-solid fa-arrow-right-arrow-left"></i> Compare</a>
                            <a href="#"><i class="fa-regular fa-heart"></i> Like</a>
                        </div>
                    </div>
                </div>
                <div class="product-info">
                    <h5 class="mb-1">${product.name}</h5>
                    <p class="mb-2">${product.description}</p>
                    <div class="d-flex align-items-center gap-3">
                        <span class="price">${product.price}</span>
                        ${product.oldPrice ? `<span class="old-price">${product.oldPrice}</span>` : ""}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (grid) {
        grid.innerHTML = products.map(p => createProductCard(p)).join('');
    }

    const shopGrid = document.getElementById('shop-product-grid');
    if (shopGrid) {
        // Render 16 products for shop (repeating for demo)
        const shopProducts = [...products, ...products];
        shopGrid.innerHTML = shopProducts.map(p => createProductCard(p, true)).join('');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();

    // Initialize Swiper (Only if on homepage)
    if (document.querySelector('.roomSwiper')) {
        const swiper = new Swiper(".roomSwiper", {
            slidesPerView: "auto",
            spaceBetween: 24,
            loop: true,
            centeredSlides: false,
            grabCursor: true,
            pagination: {
                el: ".swiper-pagination",
                clickable: true,
            },
            navigation: {
                nextEl: ".swiper-button-next",
            },
            simulateTouch: true,
            allowTouchMove: true
        });
    }

    // Initialize Collage Swiper (Only if on homepage)
    if (document.querySelector('.collageSwiper')) {
        const collageSwiper = new Swiper(".collageSwiper", {
            slidesPerView: "auto",
            spaceBetween: 16,
            loop: true,
            speed: 18000,
            autoplay: {
                delay: 0,
                disableOnInteraction: false,
            },
            allowTouchMove: false,
        });
    }
});
