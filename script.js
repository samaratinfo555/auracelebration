// Aura Celebration - Interactive Application Logic

// 1. Dynamic Gallery Data Generation (100 Balloon Decorative Options)
const IMAGES_POOL = [
    { id: 'photo-1530103862676-de8c9debad1d', keyword: 'colorful' },
    { id: 'photo-1507504038482-7621c37b2f4d', keyword: 'gold' },
    { id: 'photo-1513151233558-d860c5398176', keyword: 'celebration' },
    { id: 'photo-1527529482837-4698179dc6ce', keyword: 'birthday' },
    { id: 'photo-1578849278619-e73505e9610f', keyword: 'pastel' },
    { id: 'photo-1606836591695-4d58a73ead3e', keyword: 'proposal' },
    { id: 'photo-1621972750749-0fbb1abb7736', keyword: 'arch' },
    { id: 'photo-1525253086316-d0c936c814f8', keyword: 'babyshower' },
    { id: 'photo-1549417229-aa67d3263c09', keyword: 'luxury' },
    { id: 'photo-1561181286-d3fee7d55364', keyword: 'chrome' },
    { id: 'photo-1533174072545-7a4b6ad7a6c3', keyword: 'party' },
    { id: 'photo-1516450360452-9312f5e86fc7', keyword: 'neon' },
    { id: 'photo-1464366400600-7168b8af9bc3', keyword: 'champagne' },
    { id: 'photo-1504196606672-aef5c9cefc92', keyword: 'cloud' },
    { id: 'photo-1518156677180-95a2893f3e9f', keyword: 'candles' },
    { id: 'photo-1583939003579-730e3918a45a', keyword: 'bedroom' },
    { id: 'photo-1519741497674-611481863552', keyword: 'wedding' },
    { id: 'photo-1502082553048-f009c37129b9', keyword: 'corporate' },
    { id: 'photo-1501281668745-f7f57925c3b4', keyword: 'outdoor' },
    { id: 'photo-1522158632663-6140627451c8', keyword: 'kids' },
    { id: 'photo-1517263904808-5dc91e3e7044', keyword: 'pathway' },
    { id: 'photo-1531747118685-ca8fa6e08806', keyword: 'lobby' },
    { id: 'photo-1517457373958-b7bdd4587205', keyword: 'lights' },
    { id: 'photo-1505232458627-d727d483f840', keyword: 'centerpiece' },
    { id: 'photo-1513201099705-a9746e1e201f', keyword: 'elegant' }
];

const ADJECTIVES = ["Pastel", "Luxe Chrome", "Whimsical Organic", "Matte", "Royal Glam", "Blush Pink", "Tropical Dream", "Retro Glow", "Starlight", "Minimalist Matte", "Enchanted Forest", "Golden Sunset", "Vintage", "Magical Forest", "Cyber Neon", "Princess Pink", "Wild Safari", "Galaxy Starry", "Sunset Glow", "Winter Wonderland"];
const SHADES = ["Rose Gold & Blush", "Gold & Deep Black", "Silver & Navy Blue", "Sage Green & Ivory", "Champagne & Peach", "Soft Lavender & Lilac", "Emerald & Metallic Gold", "Midnight Blue & Silver", "Teal & Rose Gold", "Pastel Rainbow", "Candy Pink & White", "Crimson Red & Charcoal", "Monochrome Slate", "Warm Apricot & Cream", "Burgundy & Gold", "Mint Green & Lemon Yellow", "Lilac & Soft Pearl", "Tiffany Blue & White", "Earthy Terracotta & Sand", "Fuchsia & Electric Purple"];
const STYLES = ["Organic Backdrop Garland", "Half-Circle Arch", "Welcome Entrance Archway", "Circular Ring Backdrop Frame", "Themed Photo Booth Set", "Helium Floating Cloud Set", "Grand Balloon Backdrop Wall", "Symmetrical Balloon Pillars", "Geometric Hexagon Frame", "Floating Staircase Cascade", "Table Centerpiece Set", "Balloon Drop Canopy Rig", "Ceiling Balloon Cloud Canopy", "Double-Stuffed Backdrop Arch", "LED Neon Ring Frame Set"];

const CATEGORIES = ["Birthday", "Anniversary", "Baby Shower", "Wedding", "Corporate"];

function generateGalleryData() {
    const data = [];
    
    // Generate exactly 100 distinct decorative options
    for (let i = 1; i <= 100; i++) {
        const categoryIndex = (i - 1) % CATEGORIES.length;
        const category = CATEGORIES[categoryIndex];
        
        // Pick terms deterministically using index-based math to ensure consistency
        const adj = ADJECTIVES[(i * 3) % ADJECTIVES.length];
        const shade = SHADES[(i * 7) % SHADES.length];
        const style = STYLES[(i * 11) % STYLES.length];
        
        const name = `${adj} ${shade} ${style}`;
        
        // Base rates based on type of style and category multipliers
        let basePrice = 3500;
        if (style.includes("Wall") || style.includes("Booth")) basePrice = 12000;
        else if (style.includes("Ring") || style.includes("Hexagon")) basePrice = 6800;
        else if (style.includes("Arch") || style.includes("Garland")) basePrice = 5000;
        else if (style.includes("Helium") || style.includes("Pillars")) basePrice = 3000;
        
        // Customize pricing a bit for diversity
        const finalPrice = Math.round((basePrice + ((i * 123) % 40) * 100) / 100) * 100;
        
        // Pick an image from the pool and add unique signature to force distinct caching
        const imgIndex = (i - 1) % IMAGES_POOL.length;
        const imgObj = IMAGES_POOL[imgIndex];
        const image = `https://images.unsplash.com/${imgObj.id}?auto=format&fit=crop&w=600&q=80&sig=${i}`;
        
        // Ratings from 4.6 to 5.0
        const rating = (4.6 + ((i * 17) % 5) * 0.1).toFixed(1);
        const reviewsCount = 12 + ((i * 29) % 80);
        
        // Setups range from 1 to 4.5 hours
        const setupHours = (1.5 + ((i * 3) % 7) * 0.5).toFixed(1);
        
        // Generate description based on name and category
        const description = `This luxury ${category.toLowerCase()} balloon decoration features high-quality biodegradable latex balloons in a beautiful ${shade.toLowerCase()} layout. Perfectly structured as a ${style.toLowerCase()}, it comes complete with professional frame stands, rigging hardware, and detailed design polishing. Ideal for creating custom photographic moments.`;
        
        const tags = [
            category,
            adj.split(" ")[0],
            shade.split(" ")[0],
            style.split(" ")[0]
        ];

        data.push({
            id: i,
            name,
            category,
            price: finalPrice,
            rating,
            reviewsCount,
            image,
            setupHours,
            description,
            tags
        });
    }
    
    return data;
}

const GALLERY_DATA = generateGalleryData();

// 2. State Variables for Gallery
let filteredData = [...GALLERY_DATA];
let currentPage = 1;
const itemsPerPage = 12;

// Elements
const galleryGrid = document.getElementById('gallery-grid');
const paginationContainer = document.getElementById('gallery-pagination');
const searchInput = document.getElementById('gallery-search');
const clearSearchBtn = document.getElementById('clear-search');
const filterTabsContainer = document.getElementById('filter-tabs');
const sortSelect = document.getElementById('gallery-sort');
const galleryCount = document.getElementById('gallery-count');

// Initialize Gallery Functions
function initGallery() {
    renderGallery();
    setupGalleryListeners();
}

// Render the grid elements for the current page
function renderGallery() {
    galleryGrid.innerHTML = '';
    
    if (filteredData.length === 0) {
        galleryGrid.innerHTML = `
            <div class="gallery-empty">
                <i class="fa-regular fa-folder-open"></i>
                <h3>No decorations match your filters</h3>
                <p>Try searching for general keywords like "gold", "pink", "ring", or select a different category.</p>
                <button class="btn btn-primary btn-sm" id="reset-gallery-btn">View All Options</button>
            </div>
        `;
        document.getElementById('reset-gallery-btn').addEventListener('click', resetGalleryFilters);
        paginationContainer.innerHTML = '';
        galleryCount.textContent = `Showing 0 of 100 options`;
        return;
    }
    
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage, filteredData.length);
    const pageItems = filteredData.slice(startIndex, endIndex);
    
    // Update count display
    galleryCount.textContent = `Showing ${startIndex + 1}-${endIndex} of ${filteredData.length} matches`;
    
    // Inject card elements
    pageItems.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'gallery-card';
        card.style.animationDelay = `${index * 0.05}s`;
        card.innerHTML = `
            <div class="gallery-img-wrapper">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="gallery-tag">${item.category}</span>
                <span class="gallery-rating"><i class="fa-solid fa-star"></i> ${item.rating}</span>
            </div>
            <div class="gallery-card-body">
                <h4>${item.name}</h4>
                <div class="gallery-card-footer">
                    <span class="gallery-price">₹${item.price.toLocaleString('en-IN')}</span>
                    <span class="gallery-action-text">Details <i class="fa-solid fa-arrow-right"></i></span>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => openLightbox(item));
        galleryGrid.appendChild(card);
    });
    
    renderPagination();
}

// Render pagination numbers and control buttons
function renderPagination() {
    paginationContainer.innerHTML = '';
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    
    if (totalPages <= 1) return;
    
    // Prev Button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderGallery();
            document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
        }
    });
    paginationContainer.appendChild(prevBtn);
    
    // Numeric Buttons
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + 4);
    if (endPage - startPage < 4) {
        startPage = Math.max(1, endPage - 4);
    }
    
    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', () => {
            currentPage = i;
            renderGallery();
            document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
        });
        paginationContainer.appendChild(pageBtn);
    }
    
    // Next Button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderGallery();
            document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
        }
    });
    paginationContainer.appendChild(nextBtn);
}

// Attach event listeners for inputs
function setupGalleryListeners() {
    // Search input
    searchInput.addEventListener('input', (e) => {
        const val = e.target.value.toLowerCase().trim();
        if (val) {
            clearSearchBtn.style.display = 'block';
        } else {
            clearSearchBtn.style.display = 'none';
        }
        applyFilters();
    });
    
    clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearSearchBtn.style.display = 'none';
        applyFilters();
    });
    
    // Category tabs clicking
    const tabs = filterTabsContainer.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            applyFilters();
        });
    });
    
    // Sorting Select
    sortSelect.addEventListener('change', () => {
        applyFilters();
    });
}

// Reset filters to default state
function resetGalleryFilters() {
    searchInput.value = '';
    clearSearchBtn.style.display = 'none';
    const tabs = filterTabsContainer.querySelectorAll('.filter-tab');
    tabs.forEach(t => t.classList.remove('active'));
    tabs[0].classList.add('active'); // Set 'All' active
    sortSelect.value = 'default';
    applyFilters();
}

// Triggered on page updates, tab clicks, sorting changes
function applyFilters() {
    const searchVal = searchInput.value.toLowerCase().trim();
    const activeTab = filterTabsContainer.querySelector('.filter-tab.active');
    const selectedCategory = activeTab ? activeTab.getAttribute('data-category') : 'All';
    const sortVal = sortSelect.value;
    
    // 1. Filter by category
    let items = [...GALLERY_DATA];
    if (selectedCategory !== 'All') {
        items = items.filter(item => item.category === selectedCategory);
    }
    
    // 2. Filter by search query
    if (searchVal) {
        items = items.filter(item => {
            return item.name.toLowerCase().includes(searchVal) || 
                   item.description.toLowerCase().includes(searchVal) ||
                   item.tags.some(tag => tag.toLowerCase().includes(searchVal));
        });
    }
    
    // 3. Sort items
    if (sortVal === 'price-low') {
        items.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'price-high') {
        items.sort((a, b) => b.price - a.price);
    } else if (sortVal === 'rating') {
        items.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    }
    
    filteredData = items;
    currentPage = 1; // Reset to page 1
    renderGallery();
}

// Public API for other elements to programmatically filter the gallery (e.g. Categories highlight grid)
window.filterGallery = function(categoryName) {
    const tabs = filterTabsContainer.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('data-category') === categoryName) {
            tab.classList.add('active');
        }
    });
    
    // Scroll to section
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
    applyFilters();
};

// 3. Lightbox Detail Modal Management
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('modal-title');
const lightboxCategory = document.getElementById('lightbox-category');
const lightboxStars = document.getElementById('lightbox-stars');
const lightboxRatingVal = document.getElementById('lightbox-rating-val');
const lightboxDesc = document.getElementById('lightbox-desc');
const lightboxTime = document.getElementById('lightbox-time');
const lightboxPrice = document.getElementById('lightbox-price');
const modalWhatsappBtn = document.getElementById('modal-whatsapp-btn');
const modalBookBtn = document.getElementById('modal-book-btn');

function openLightbox(item) {
    lightboxImg.src = item.image;
    lightboxTitle.textContent = item.name;
    lightboxCategory.textContent = item.category;
    
    // Rating Stars
    const fullStars = Math.floor(parseFloat(item.rating));
    let starsText = '⭐'.repeat(fullStars);
    lightboxStars.textContent = starsText;
    lightboxRatingVal.textContent = `${item.rating} (${item.reviewsCount} reviews)`;
    
    lightboxDesc.textContent = item.description;
    lightboxTime.textContent = `${item.setupHours} Hours`;
    lightboxPrice.textContent = `₹${item.price.toLocaleString('en-IN')}`;
    
    // WhatsApp Pre-composed Message Integration
    const messageText = encodeURIComponent(`Hi Aura Celebration, I am interested in booking the decoration setup: "${item.name}" (ID: #${item.id}) listed under category "${item.category}" for approx ₹${item.price.toLocaleString('en-IN')}. Please check availability.`);
    modalWhatsappBtn.onclick = () => {
        window.open(`https://wa.me/919876543210?text=${messageText}`, '_blank');
    };
    
    modalBookBtn.onclick = () => {
        // Pre-fill fields in the form and scroll
        document.getElementById('contact-event').value = item.category;
        
        let budgetSelector = document.getElementById('contact-budget');
        if (item.price < 5000) budgetSelector.value = "Budget Under 5k";
        else if (item.price <= 10000) budgetSelector.value = "Standard 5k-10k";
        else if (item.price <= 20000) budgetSelector.value = "Luxe 10k-20k";
        else budgetSelector.value = "Grand Above 20k";
        
        document.getElementById('contact-message').value = `Inquiry regarding specific theme: "${item.name}" (Price range: ₹${item.price}). Details: `;
        
        closeLightbox();
        document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    };
    
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock scrolling
}

function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = ''; // Unlock scrolling
}

lightboxClose.addEventListener('click', closeLightbox);

// Close modal on click outside content card
lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) {
        closeLightbox();
    }
});

// ESC key listener to close lightbox
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
        closeLightbox();
    }
});

// 4. Real-time Pricing Calculator Logic
const calcEvent = document.getElementById('calc-event-type');
const calcSize = document.getElementById('calc-size-range');
const calcSizeDisplay = document.getElementById('current-size-display');
const calcQualityInputs = document.getElementsByName('calc-quality');
const calcAddons = document.querySelectorAll('.calc-addon');

// Summary elements
const sumBase = document.getElementById('summary-base');
const sumMultiplier = document.getElementById('summary-multiplier');
const sumQuality = document.getElementById('summary-quality');
const sumAddons = document.getElementById('summary-addons');
const sumTotal = document.getElementById('summary-grand-total');
const bookCalcBtn = document.getElementById('book-calc-btn');

function initCalculator() {
    // Inputs change listeners
    calcEvent.addEventListener('change', calculatePrice);
    calcSize.addEventListener('input', (e) => {
        calcSizeDisplay.textContent = `${e.target.value} ft`;
        calculatePrice();
    });
    
    calcQualityInputs.forEach(input => {
        input.addEventListener('change', (e) => {
            // Update visually selected active card styling
            document.querySelectorAll('.radio-card').forEach(card => card.classList.remove('active'));
            e.target.closest('.radio-card').classList.add('active');
            calculatePrice();
        });
    });
    
    calcAddons.forEach(addon => {
        addon.addEventListener('change', calculatePrice);
    });
    
    calculatePrice(); // Run initially
}

function calculatePrice() {
    // 1. Base Setup Size Rate calculation: Let's assume size slider is length in ft.
    // Price = ₹300 per foot length base
    const length = parseInt(calcSize.value);
    const sizeBaseRate = length * 300;
    
    // 2. Event type multiplier
    const selectedOption = calcEvent.options[calcEvent.selectedIndex];
    const multiplier = parseFloat(selectedOption.getAttribute('data-multiplier'));
    
    // 3. Quality texture cost addition
    let qualityPrice = 0;
    let selectedQuality = 'standard';
    calcQualityInputs.forEach(input => {
        if (input.checked) selectedQuality = input.value;
    });
    
    if (selectedQuality === 'metallic') {
        qualityPrice = 1500;
    } else if (selectedQuality === 'luxury') {
        qualityPrice = 3000;
    }
    
    // 4. Sum up checkboxes
    let addonsTotal = 0;
    let checkedAddonNames = [];
    calcAddons.forEach(addon => {
        if (addon.checked) {
            addonsTotal += parseInt(addon.getAttribute('data-price'));
            checkedAddonNames.push(addon.closest('.checkbox-item').querySelector('.addon-text').textContent.split(" (+")[0]);
        }
    });
    
    // 5. Total
    const subTotal = (sizeBaseRate * multiplier) + qualityPrice + addonsTotal;
    const finalTotal = Math.round(subTotal);
    
    // Update summary displays
    sumBase.textContent = `₹${sizeBaseRate.toLocaleString('en-IN')}`;
    sumMultiplier.textContent = `${multiplier.toFixed(2)}x`;
    sumQuality.textContent = `+₹${qualityPrice.toLocaleString('en-IN')}`;
    sumAddons.textContent = `+₹${addonsTotal.toLocaleString('en-IN')}`;
    sumTotal.textContent = `₹${finalTotal.toLocaleString('en-IN')}`;
    
    // Setup WhatsApp booking on the final calc total
    bookCalcBtn.onclick = () => {
        const eventName = selectedOption.text.split(" (")[0];
        const qualityName = selectedQuality === 'luxury' ? 'Luxury Custom Matte' : (selectedQuality === 'metallic' ? 'Chrome/Metallic Gloss' : 'Standard Matte');
        const addonsList = checkedAddonNames.length > 0 ? checkedAddonNames.join(', ') : 'None';
        
        const messageText = encodeURIComponent(`Hi Aura Celebration, I estimated a custom decor setup using your website calculator:
- Celebration: ${eventName}
- Dimensions: ${length} ft size
- Palette Quality: ${qualityName}
- Add-ons: ${addonsList}
- Estimated Price: ₹${finalTotal.toLocaleString('en-IN')}

Please check availability and contact me regarding options!`);
        
        window.open(`https://wa.me/919876543210?text=${messageText}`, '_blank');
    };
}

// 5. Navbar sticky handling, mobile drawers & smooth scroll indicators
const mainHeader = document.querySelector('.main-header');
const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scroll-top-btn');

// Toggle mobile menu drawer
mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileToggle.classList.toggle('open');
    // Transform hamburger bars
    const bars = mobileToggle.querySelectorAll('.bar');
    if (mobileToggle.classList.contains('open')) {
        bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
    } else {
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
    }
});

// Close mobile drawer on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('open');
        const bars = mobileToggle.querySelectorAll('.bar');
        bars.forEach(bar => bar.style.transform = 'none');
        bars[1].style.opacity = '1';
    });
});

// Sticky Scroll events & Scroll to Top Show/Hide
window.addEventListener('scroll', () => {
    // Header shadow on scroll
    if (window.scrollY > 50) {
        mainHeader.style.padding = '10px 0';
        mainHeader.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.05)';
    } else {
        mainHeader.style.padding = '15px 0';
        mainHeader.style.boxShadow = 'none';
    }
    
    // Scroll to Top trigger
    if (window.scrollY > 400) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
    }
    
    // Active navigation highlight based on scrolling position
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Package Selection buttons mapping to Calculator base package prices
document.querySelectorAll('.select-pkg-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const packageName = e.target.getAttribute('data-package');
        const price = e.target.getAttribute('data-price');
        
        // Scroll to calculator
        document.getElementById('pricing-calculator').scrollIntoView({ behavior: 'smooth' });
        
        // Match settings based on package chosen
        if (packageName === 'Silver Celebration') {
            calcSize.value = 8;
            calcEvent.value = "birthday";
            document.getElementsByName('calc-quality')[0].checked = true; // Standard
            calcAddons.forEach(a => a.checked = false);
        } else if (packageName === 'Gold Gala') {
            calcSize.value = 16;
            calcEvent.value = "birthday";
            document.getElementsByName('calc-quality')[1].checked = true; // Chrome
            calcAddons.forEach(a => {
                a.checked = a.value === 'neon-sign';
            });
        } else if (packageName === 'Platinum Premiere') {
            calcSize.value = 26;
            calcEvent.value = "wedding";
            document.getElementsByName('calc-quality')[2].checked = true; // Luxury
            calcAddons.forEach(a => {
                a.checked = a.value === 'neon-sign' || a.value === 'flowers' || a.value === 'welcome-board' || a.value === 'led-lights';
            });
        }
        
        // Refresh display variables
        calcSizeDisplay.textContent = `${calcSize.value} ft`;
        
        // Update active class on radio items visually
        document.querySelectorAll('.radio-card').forEach(card => card.classList.remove('active'));
        document.querySelectorAll('.radio-card').forEach(card => {
            if (card.querySelector('input').checked) card.classList.add('active');
        });
        
        calculatePrice();
    });
});

// 6. FAQ Accordion Click Interaction
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentNode;
        const isActive = item.classList.contains('active');
        
        // Close other items
        document.querySelectorAll('.faq-item').forEach(fItem => {
            fItem.classList.remove('active');
        });
        
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// 7. Booking Form Client-side validation & Mock success feedback
const bookingForm = document.getElementById('booking-form');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;
    
    const nameInput = document.getElementById('contact-name');
    const phoneInput = document.getElementById('contact-phone');
    const emailInput = document.getElementById('contact-email');
    const dateInput = document.getElementById('contact-date');
    
    // Name validation
    if (nameInput.value.trim().length < 2) {
        nameInput.parentNode.classList.add('invalid');
        isValid = false;
    } else {
        nameInput.parentNode.classList.remove('invalid');
    }
    
    // Phone validation (valid 10 digit Indian number)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phoneInput.value.trim())) {
        phoneInput.parentNode.classList.add('invalid');
        isValid = false;
    } else {
        phoneInput.parentNode.classList.remove('invalid');
    }
    
    // Email optional but if filled must be valid
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() && !emailRegex.test(emailInput.value.trim())) {
        emailInput.parentNode.classList.add('invalid');
        isValid = false;
    } else {
        emailInput.parentNode.classList.remove('invalid');
    }
    
    // Date validation (must be future date)
    const selectedDate = new Date(dateInput.value);
    const today = new Date();
    today.setHours(0,0,0,0);
    if (!dateInput.value || selectedDate < today) {
        dateInput.parentNode.classList.add('invalid');
        isValid = false;
    } else {
        dateInput.parentNode.classList.remove('invalid');
    }
    
    if (isValid) {
        // Success Mock Response - redirect to WhatsApp with details!
        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const email = emailInput.value.trim() || 'N/A';
        const date = dateInput.value;
        const category = document.getElementById('contact-event').value;
        const budget = document.getElementById('contact-budget').value;
        const request = document.getElementById('contact-message').value.trim() || 'No special requirements.';
        
        const messageText = encodeURIComponent(`Hi Aura Celebration, I would like to submit a decoration booking request:
- Client Name: ${name}
- Phone Number: ${phone}
- Email: ${email}
- Event Date: ${date}
- Celebration: ${category}
- Package Category Range: ${budget}
- Design Notes: ${request}`);
        
        alert(`Thank you, ${name}! Your validation is successful. We are now redirecting you to WhatsApp to complete details of your request instantly.`);
        
        window.open(`https://wa.me/919876543210?text=${messageText}`, '_blank');
        
        bookingForm.reset();
    }
});

// Form inputs dynamic error styling cleanup on key up
document.querySelectorAll('#booking-form input').forEach(input => {
    input.addEventListener('input', () => {
        if (input.value.trim()) {
            input.parentNode.classList.remove('invalid');
        }
    });
});

// Run Initializers
initGallery();
initCalculator();
