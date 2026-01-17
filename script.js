// Global Variables
let currentCategory = 'current-transformers';
let currentProduct = null;
let autoPlayInterval = null;
let autoPlayEnabled = true;
let autoPlaySpeed = 5000; // 5 seconds

// Complete Product Database with Variants
const productDatabase = {
    'current-transformers': {
        categoryName: 'Current Transformers',
        description: 'Precision measurement transformers for accurate current monitoring, protection, and energy metering in electrical systems.',
        slides: [
            {
                title: 'Nylon/ABS Current Transformers',
                description: 'Lightweight, high insulation, aesthetic protection. Ideal for applications requiring moderate protection and lightweight design.',
                image: './@img/nylon-abs-resin-cast-ct.jpg',
                variants: ['nylon-abs-ct-100', 'nylon-abs-ct-200', 'nylon-abs-ct-300', 'nylon-abs-ct-400']
            },
            {
                title: 'Resin Cast Series',
                description: 'Rugged construction with enhanced durability. Superior mechanical protection for demanding industrial environments.',
                image: './@img/Nylon-abs-resin-cast-current-transformer.jpg',
                variants: ['nylon-resin-rc-500', 'nylon-resin-rc-600']
            },
            {
                title: 'Rectangular Resin Type',
                description: 'Specifically designed for busbar applications. Compact fit with excellent thermal dissipation characteristics.',
                image: './@img/rectangular-resin-type-current-transformer.jpg',
                variants: ['rectangular-rrt-700']
            },
            {
                title: 'Resin Cast Round Series',
                description: 'Circular conductor protection with dust and moisture resistance. Ideal for outdoor installations.',
                image: './@img/resin-cast-round-ct-special-purpose.jpg',
                variants: ['resin-round-rr-800']
            }
        ],
        models: [
            {
                name: 'Nylon / ABS Current Transformer Series',
                description: 'Lightweight, high insulation, aesthetic protection. Ideal for applications requiring moderate protection and lightweight design.',
                variants: [
                    {
                        id: 'nylon-abs-ct-100',
                        name: 'CT-100 Model',
                        description: 'Basic nylon housing with ABS components. Ideal for indoor applications with standard protection requirements.',
                        image: './@img/nylon-abs-resin-cast-ct.jpg',
                        specs: [
                            'Ratio: 5/5A to 500/5A',
                            'Accuracy Class: 1.0',
                            'Frequency: 50/60 Hz',
                            'Burden: 2.5 VA',
                            'Insulation: Class B (130°C)',
                            'Mounting: Panel mount',
                            'Protection: IP20',
                            'Weight: 0.5 kg',
                            'Standards: IEC 61869-2'
                        ],
                        applications: [
                            'Indoor panel mounting',
                            'Energy metering',
                            'Protection relays',
                            'Power quality monitoring'
                        ]
                    },
                    {
                        id: 'nylon-abs-ct-200',
                        name: 'CT-200 Model',
                        description: 'Enhanced insulation with improved thermal properties for higher temperature applications.',
                        image: './@img/Nylon-abs-resin-cast-current-transformer.jpg',
                        specs: [
                            'Ratio: 10/5A to 1000/5A',
                            'Accuracy Class: 0.5',
                            'Frequency: 50/60 Hz',
                            'Burden: 5 VA',
                            'Insulation: Class F (155°C)',
                            'Mounting: DIN rail',
                            'Protection: IP40',
                            'Weight: 0.8 kg',
                            'Standards: IEC 61869-1'
                        ],
                        applications: [
                            'Industrial automation',
                            'Motor protection',
                            'HVAC systems',
                            'Process control'
                        ]
                    },
                    {
                        id: 'nylon-abs-ct-300',
                        name: 'CT-300 Model',
                        description: 'High precision model with advanced metering capabilities for critical measurement applications.',
                        image: './@img/nylon-current-transformer.jpg',
                        specs: [
                            'Ratio: 50/5A to 3000/5A',
                            'Accuracy Class: 0.2S',
                            'Frequency: 50/60 Hz',
                            'Burden: 10 VA',
                            'Insulation: Class H (180°C)',
                            'Mounting: Through-hole',
                            'Protection: IP54',
                            'Weight: 1.2 kg',
                            'Standards: IEC 60044-1'
                        ],
                        applications: [
                            'Precision metering',
                            'Revenue billing',
                            'Power quality analysis',
                            'Grid monitoring'
                        ]
                    },
                    {
                        id: 'nylon-abs-ct-400',
                        name: 'CT-400 Model',
                        description: 'Industrial grade with rugged construction for harsh environments and heavy-duty applications.',
                        image: './@img/23.jpg',
                        specs: [
                            'Ratio: 100/5A to 5000/5A',
                            'Accuracy Class: 0.5',
                            'Frequency: 50/60 Hz',
                            'Burden: 15 VA',
                            'Insulation: Class C (220°C)',
                            'Mounting: Busbar',
                            'Protection: IP65',
                            'Weight: 2.5 kg',
                            'Standards: ANSI C57.13'
                        ],
                        applications: [
                            'Heavy industry',
                            'Mining operations',
                            'Oil & gas',
                            'Marine applications'
                        ]
                    }
                ]
            },
            {
                name: 'Nylon / ABS + Resin Cast Series',
                description: 'Rugged construction with enhanced durability. Superior mechanical protection for demanding industrial environments.',
                variants: [
                    {
                        id: 'nylon-resin-rc-500',
                        name: 'RC-500 Model',
                        description: 'Standard resin cast with improved mechanical strength and environmental protection.',
                        image: './@img/nylon-abs-resin-cast-ct.jpg',
                        specs: [
                            'Ratio: 20/5A to 2000/5A',
                            'Accuracy Class: 0.5',
                            'Frequency: 50/60 Hz',
                            'Burden: 7.5 VA',
                            'Insulation: Epoxy resin cast',
                            'Mounting: Panel/DIN rail',
                            'Protection: IP66',
                            'Weight: 1.5 kg',
                            'Standards: IEC 61869-2'
                        ],
                        applications: [
                            'Outdoor installations',
                            'Chemical plants',
                            'Water treatment',
                            'Food processing'
                        ]
                    },
                    {
                        id: 'nylon-resin-rc-600',
                        name: 'RC-600 Model',
                        description: 'High temperature resistant resin formulation for extreme thermal conditions.',
                        image: './@img/Nylon-abs-resin-cast-current-transformer.jpg',
                        specs: [
                            'Ratio: 50/5A to 4000/5A',
                            'Accuracy Class: 0.5',
                            'Frequency: 50/60 Hz',
                            'Burden: 10 VA',
                            'Insulation: High-temp epoxy',
                            'Mounting: Custom brackets',
                            'Protection: IP67',
                            'Weight: 2.0 kg',
                            'Standards: IEEE C57.13'
                        ],
                        applications: [
                            'High temperature areas',
                            'Foundries',
                            'Glass manufacturing',
                            'Ceramic kilns'
                        ]
                    }
                ]
            },
            {
                name: 'Rectangular Resin Type Series',
                description: 'Specifically designed for busbar applications. Compact fit with excellent thermal dissipation characteristics.',
                variants: [
                    {
                        id: 'rectangular-rrt-700',
                        name: 'RRT-700 Model',
                        description: 'Standard rectangular design for standard busbars with optimized space utilization.',
                        image: './@img/rectangular-resin-type-current-transformer.jpg',
                        specs: [
                            'Ratio: 100/5A to 4000/5A',
                            'Accuracy Class: 0.5, 1.0',
                            'Frequency: 50/60 Hz',
                            'Burden: 10 VA to 30 VA',
                            'Insulation: Epoxy resin',
                            'Busbar Size: 25x3mm to 200x10mm',
                            'Protection: IP54',
                            'Weight: 2.5 kg to 8 kg',
                            'Standards: IEC 61869-2'
                        ],
                        applications: [
                            'Busbar systems',
                            'Switchgear',
                            'Distribution panels',
                            'Substations'
                        ]
                    }
                ]
            },
            {
                name: 'Resin Cast Round Series',
                description: 'Circular conductor protection with dust and moisture resistance. Ideal for outdoor installations.',
                variants: [
                    {
                        id: 'resin-round-rr-800',
                        name: 'RR-800 Model',
                        description: 'IP65 rated for outdoor and harsh environments with superior weather protection.',
                        image: './@img/resin-cast-round-ct-special-purpose.jpg',
                        specs: [
                            'Ratio: 10/5A to 3000/5A',
                            'Accuracy Class: 0.5, 1.0',
                            'Frequency: 50/60 Hz',
                            'Burden: 5 VA to 15 VA',
                            'Insulation: Weather-proof epoxy',
                            'Mounting: Various options',
                            'Protection: IP65/IP66',
                            'Weight: 1.8 kg to 5 kg',
                            'Standards: IEC 60529'
                        ],
                        applications: [
                            'Outdoor substations',
                            'Renewable energy',
                            'Marine environments',
                            'Coastal areas'
                        ]
                    }
                ]
            }
        ]
    },
    'control-transformers': {
        categoryName: 'Control Transformers',
        description: 'Reliable voltage transformation for control circuits in industrial automation, machinery, and instrumentation systems.',
        slides: [
            {
                title: 'Single Phase Control Transformers',
                description: 'Designed for supplying control circuits with single-phase input. Reliable and efficient for various control applications.',
                image: './@img/tape-wound-metering-round-round-type.png',
                variants: ['single-phase-ctrl']
            },
            {
                title: 'Three Phase Control Transformers',
                description: 'Used in industrial settings for control circuits for motors, PLCs, instrumentation, etc. Robust and reliable for heavy-duty applications.',
                image: './@img/resin-cast-round-current-transformer.jpg',
                variants: ['three-phase-ctrl']
            }
        ],
        models: [
            {
                name: 'Control Transformer Series',
                description: 'Designed for supplying control circuits with stable and reliable voltage transformation.',
                variants: [
                    {
                        id: 'single-phase-ctrl',
                        name: 'Single Phase Control Transformer',
                        description: 'Designed for supplying control circuits with single-phase input. Reliable and efficient for various control applications.',
                        image: './@img/tape-wound-metering-round-round-type.png',
                        specs: [
                            'Primary Voltage: Up to 600V',
                            'Secondary Voltage: 24V, 48V, 110V, 120V',
                            'Power Rating: 50VA to 5000VA',
                            'Frequency: 50/60 Hz',
                            'Insulation Class: Class B, 130°C',
                            'Mounting: Panel mount, Foot mount',
                            'Protection: Thermal overload',
                            'Weight: 1 kg to 25 kg',
                            'Standards: IEC 61558-2-2'
                        ],
                        applications: [
                            'Control panels',
                            'Relay circuits',
                            'PLC power supply',
                            'Instrumentation'
                        ]
                    },
                    {
                        id: 'three-phase-ctrl',
                        name: 'Three Phase Control Transformer',
                        description: 'Used in industrial settings for control circuits for motors, PLCs, instrumentation, etc. Robust and reliable for heavy-duty applications.',
                        image: './@img/resin-cast-round-current-transformer.jpg',
                        specs: [
                            'Primary Voltage: Up to 600V 3-phase',
                            'Secondary Voltage: 24V, 48V, 110V, 120V',
                            'Power Rating: 100VA to 10000VA',
                            'Frequency: 50/60 Hz',
                            'Insulation Class: Class F, 155°C',
                            'Mounting: Panel mount, Floor mount',
                            'Protection: IP20 standard',
                            'Weight: 3 kg to 50 kg',
                            'Standards: IEC 61558-2-2'
                        ],
                        applications: [
                            'Motor control centers',
                            'Industrial automation',
                            'Process control',
                            'Machine tools'
                        ]
                    }
                ]
            }
        ]
    },
    'line-choke': {
        categoryName: 'Line Choke',
        description: 'EMI suppression and inrush current limitation devices essential for power quality management in electrical systems.',
        slides: [
            {
                title: 'Standard Line Choke',
                description: 'Standard line choke for harmonic suppression in VFD applications and power quality improvement.',
                image: './@img/nylon-current-transformer.jpg',
                variants: ['line-choke-lc-1100']
            },
            {
                title: 'High Current Line Choke',
                description: 'High current rating model for industrial applications with heavy power loads.',
                image: './@img/tape-wound-metering-round-round-type.png',
                variants: ['line-choke-lc-1200']
            }
        ],
        models: [
            {
                name: 'Line Choke Series',
                description: 'Designed to suppress electromagnetic interference and limit inrush currents in electrical systems.',
                variants: [
                    {
                        id: 'line-choke-lc-1100',
                        name: 'LC-1100 Model',
                        description: 'Standard line choke for harmonic suppression in VFD applications and power quality improvement.',
                        image: './@img/nylon-current-transformer.jpg',
                        specs: [
                            'Inductance: 0.1mH to 10mH',
                            'Current Rating: Up to 100A',
                            'Voltage Rating: Up to 500V',
                            'Frequency: 50/60 Hz',
                            'Insulation Class: Class H, 180°C',
                            'Mounting: Various options',
                            'Protection: Thermal Class F',
                            'Weight: 2 kg to 15 kg',
                            'Standards: IEC 60939'
                        ],
                        applications: [
                            'VFD input/output',
                            'Harmonic filtering',
                            'Power factor correction',
                            'Motor protection'
                        ]
                    },
                    {
                        id: 'line-choke-lc-1200',
                        name: 'LC-1200 Model',
                        description: 'High current rating model for industrial applications with heavy power loads.',
                        image: './@img/tape-wound-metering-round-round-type.png',
                        specs: [
                            'Inductance: 1mH to 100mH',
                            'Current Rating: Up to 500A',
                            'Voltage Rating: Up to 1000V',
                            'Frequency: 50/60 Hz',
                            'Insulation Class: Class C, 220°C',
                            'Mounting: Heavy-duty',
                            'Protection: IP20 standard',
                            'Weight: 5 kg to 50 kg',
                            'Standards: IEC 60939'
                        ],
                        applications: [
                            'Heavy industry',
                            'Large motors',
                            'Power distribution',
                            'Renewable energy'
                        ]
                    }
                ]
            }
        ]
    },
    'custom-products': {
        categoryName: 'Customised Products',
        description: 'Tailored transformer designs to meet unique client requirements across industries. From specialized ratings to specific environmental protections.',
        slides: [
            {
                title: 'Custom Transformer Solutions',
                description: 'Complete custom design service for unique transformer requirements across all industries.',
                image: './@img/tape-wound-metering-round-round-type.png',
                variants: ['custom-solutions']
            },
            {
                title: 'Special Environment Solutions',
                description: 'Transformers designed for extreme temperatures, corrosive environments, or hazardous areas.',
                image: './@img/varnish-tape-insulated-rectangular-ct.jpg',
                variants: ['special-env']
            },
            {
                title: 'Explosion Proof Transformers',
                description: 'Designed for use in hazardous locations where explosive atmospheres may occur.',
                image: './@img/resin-cast-round-current-transformer.jpg',
                variants: ['explosion-proof']
            }
        ],
        models: [
            {
                name: 'Custom Solutions',
                description: 'Bespoke designs for unique applications and specific industrial requirements.',
                variants: [
                    {
                        id: 'custom-solutions',
                        name: 'Custom Transformer Solutions',
                        description: 'Complete custom design service for unique transformer requirements across all industries.',
                        image: './@img/tape-wound-metering-round-round-type.png',
                        specs: [
                            'Custom specifications',
                            'Wide range of voltage/current ratings',
                            'Special environmental protections',
                            'Explosion-proof designs available',
                            'High-temperature resistant materials',
                            'Custom mounting and connection options',
                            'Rapid prototyping available',
                            'Complete testing and certification',
                            'Standards: Custom to requirements'
                        ],
                        applications: [
                            'Specialized industrial',
                            'Defense applications',
                            'Medical equipment',
                            'Aerospace',
                            'Research projects'
                        ]
                    },
                    {
                        id: 'special-env',
                        name: 'Special Environment Solutions',
                        description: 'Transformers designed for extreme temperatures, corrosive environments, or hazardous areas.',
                        image: './@img/varnish-tape-insulated-rectangular-ct.jpg',
                        specs: [
                            'Temperature Range: -60°C to +200°C',
                            'Corrosion Resistance: CR4/CR5',
                            'Hazardous Area: ATEX, IECEx',
                            'Ingress Protection: IP66/IP67/IP68',
                            'Vibration Resistance: IEC 60068-2-6',
                            'Shock Resistance: IEC 60068-2-27',
                            'Materials: Special alloys/composites',
                            'Testing: Custom environmental tests',
                            'Certifications: As required'
                        ],
                        applications: [
                            'Oil & gas platforms',
                            'Chemical processing',
                            'Marine offshore',
                            'Arctic environments',
                            'Desert installations'
                        ]
                    },
                    {
                        id: 'explosion-proof',
                        name: 'Explosion Proof Transformers',
                        description: 'Designed for use in hazardous locations where explosive atmospheres may occur.',
                        image: './@img/resin-cast-round-current-transformer.jpg',
                        specs: [
                            'Zone: 0, 1, 2, 20, 21, 22',
                            'Gas Groups: I, IIA, IIB, IIC',
                            'Temperature Class: T1 to T6',
                            'Protection Type: Ex d, Ex e, Ex i',
                            'Enclosure: Cast aluminum/steel',
                            'Flame Path: Certified design',
                            'Certifications: ATEX, IECEx, UL',
                            'Testing: Explosion tests',
                            'Standards: IEC 60079 series'
                        ],
                        applications: [
                            'Petrochemical plants',
                            'Paint spraying',
                            'Grain handling',
                            'Fuel storage',
                            'Pharmaceutical'
                        ]
                    }
                ]
            }
        ]
    }
};

// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const catBtns = document.querySelectorAll('.cat-btn');
const mobileCategorySelector = document.getElementById('mobileCategory');
const productModal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');
const contactForm = document.getElementById('contactForm');
const categorySections = document.querySelectorAll('.category-section');

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile menu
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Initialize product page functionality
    if (catBtns.length > 0) {
        initializeProductsPage();
    }
    
    // Initialize contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
    
    // Initialize modal close button
    if (closeModal) {
        closeModal.addEventListener('click', closeProductModal);
    }
    
    // Close modal when clicking outside
    if (productModal) {
        productModal.addEventListener('click', function(e) {
            if (e.target === productModal) {
                closeProductModal();
            }
        });
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && productModal.classList.contains('active')) {
            closeProductModal();
        }
    });
    
    // Set active navigation based on current page
    setActiveNavigation();
    
    // Initialize product variant click handlers
    initializeProductVariants();
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Initialize sliders
    initializeSliders();
});

// Mobile Menu Toggle
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Set Active Navigation
function setActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Handle Navbar Scroll Effect
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    }
}

// Product Page Initialization
function initializeProductsPage() {
    // Set default category
    showCategory(currentCategory);
    
    // Setup category buttons
    catBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            catBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show selected category
            const category = this.dataset.category;
            showCategory(category);
            
            // Update URL hash
            window.history.pushState(null, '', `#${category}`);
        });
    });
    
    // Setup mobile category selector
    if (mobileCategorySelector) {
        mobileCategorySelector.addEventListener('change', function() {
            const category = this.value;
            
            // Update active button
            catBtns.forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.category === category) {
                    btn.classList.add('active');
                }
            });
            
            // Show selected category
            showCategory(category);
            
            // Update URL hash
            window.history.pushState(null, '', `#${category}`);
        });
    }
    
    // Check URL hash on load
    const hash = window.location.hash.substring(1);
    if (hash && productDatabase[hash]) {
        currentCategory = hash;
        showCategory(currentCategory);
        
        // Update active button
        catBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.category === currentCategory) {
                btn.classList.add('active');
            }
        });
        
        // Update mobile selector
        if (mobileCategorySelector) {
            mobileCategorySelector.value = currentCategory;
        }
    }
}

// Show Category
function showCategory(category) {
    currentCategory = category;
    
    // Stop any running auto-play
    stopAutoPlay();
    
    // Hide all category sections
    categorySections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected category
    const selectedSection = document.getElementById(category);
    if (selectedSection) {
        selectedSection.classList.add('active');
        
        // Reset slider to first slide
        const slider = selectedSection.querySelector('.slider-wrapper');
        if (slider) {
            const slides = slider.querySelectorAll('.slider-slide');
            slides.forEach((slide, index) => {
                slide.classList.remove('active');
                if (index === 0) slide.classList.add('active');
            });
            
            // Update dots
            const dots = selectedSection.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                dot.classList.remove('active');
                if (index === 0) dot.classList.add('active');
            });
        }
        
        // Update variants display
        updateVariantsDisplay(category, 0);
        
        // Start auto-play for this category
        startAutoPlay(selectedSection);
        
        // Scroll to category section
        setTimeout(() => {
            selectedSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}

// Initialize Sliders
function initializeSliders() {
    // Add event listeners to all sliders
    document.querySelectorAll('.category-slider').forEach(slider => {
        const prevBtn = slider.querySelector('.slider-prev');
        const nextBtn = slider.querySelector('.slider-next');
        const dots = slider.querySelectorAll('.dot');
        const autoToggle = slider.querySelector('.auto-toggle');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                navigateSlide(slider, -1);
                resetAutoPlay(slider);
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                navigateSlide(slider, 1);
                resetAutoPlay(slider);
            });
        }
        
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const slideIndex = parseInt(dot.dataset.slide);
                goToSlide(slider, slideIndex);
                resetAutoPlay(slider);
            });
        });
        
        if (autoToggle) {
            autoToggle.addEventListener('click', () => toggleAutoPlay(slider));
        }
    });
    
    // Start auto-play for initial category
    const initialSection = document.getElementById(currentCategory);
    if (initialSection) {
        startAutoPlay(initialSection);
    }
}

// Navigate Slide
function navigateSlide(slider, direction) {
    const wrapper = slider.querySelector('.slider-wrapper');
    const slides = wrapper.querySelectorAll('.slider-slide');
    const dots = slider.querySelectorAll('.dot');
    
    let currentIndex = -1;
    slides.forEach((slide, index) => {
        if (slide.classList.contains('active')) {
            currentIndex = index;
        }
    });
    
    if (currentIndex === -1) return;
    
    // Calculate new index
    let newIndex = currentIndex + direction;
    if (newIndex < 0) newIndex = slides.length - 1;
    if (newIndex >= slides.length) newIndex = 0;
    
    // Update slides
    slides[currentIndex].classList.remove('active');
    slides[newIndex].classList.add('active');
    
    // Update dots
    dots[currentIndex].classList.remove('active');
    dots[newIndex].classList.add('active');
    
    // Update variants display
    const categorySection = slider.closest('.category-section');
    const categoryId = categorySection.id;
    updateVariantsDisplay(categoryId, newIndex);
}

// Go to Specific Slide
function goToSlide(slider, slideIndex) {
    const wrapper = slider.querySelector('.slider-wrapper');
    const slides = wrapper.querySelectorAll('.slider-slide');
    const dots = slider.querySelectorAll('.dot');
    
    // Update slides
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === slideIndex);
    });
    
    // Update dots
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === slideIndex);
    });
    
    // Update variants display
    const categorySection = slider.closest('.category-section');
    const categoryId = categorySection.id;
    updateVariantsDisplay(categoryId, slideIndex);
}

// Update Variants Display
function updateVariantsDisplay(categoryId, slideIndex) {
    const categorySection = document.getElementById(categoryId);
    if (!categorySection) return;
    
    const variantsGrid = categorySection.querySelector('.variants-grid');
    if (!variantsGrid) return;
    
    const categoryData = productDatabase[categoryId];
    if (!categoryData || !categoryData.slides || !categoryData.slides[slideIndex]) return;
    
    const slide = categoryData.slides[slideIndex];
    variantsGrid.innerHTML = '';
    
    slide.variants.forEach(variantId => {
        const variant = findProductById(variantId);
        if (variant) {
            const variantCard = createVariantCard(variant);
            variantsGrid.appendChild(variantCard);
        }
    });
}

// Create Variant Card
function createVariantCard(variant) {
    const card = document.createElement('div');
    card.className = 'variant-card';
    card.dataset.product = variant.id;
    
    card.innerHTML = `
        <img src="${variant.image}" alt="${variant.name}" class="variant-image">
        <div class="variant-content">
            <h4>${variant.name}</h4>
            <p>${variant.description}</p>
            <button class="btn btn-outline view-variant">View Details</button>
        </div>
    `;
    
    return card;
}

// Start Auto-play
function startAutoPlay(section) {
    if (!autoPlayEnabled) return;
    
    const slider = section.querySelector('.category-slider');
    if (!slider) return;
    
    // Clear any existing interval
    if (autoPlayInterval) clearInterval(autoPlayInterval);
    
    // Start new interval
    autoPlayInterval = setInterval(() => {
        navigateSlide(slider, 1);
    }, autoPlaySpeed);
}

// Stop Auto-play
function stopAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
    }
}

// Reset Auto-play
function resetAutoPlay(slider) {
    stopAutoPlay();
    
    if (autoPlayEnabled) {
        const section = slider.closest('.category-section');
        startAutoPlay(section);
    }
}

// Toggle Auto-play
function toggleAutoPlay(slider) {
    const toggleBtn = slider.querySelector('.auto-toggle');
    
    autoPlayEnabled = !autoPlayEnabled;
    
    if (autoPlayEnabled) {
        toggleBtn.innerHTML = '<i class="fas fa-pause"></i> Pause Auto-play';
        toggleBtn.classList.add('active');
        startAutoPlay(slider.closest('.category-section'));
    } else {
        toggleBtn.innerHTML = '<i class="fas fa-play"></i> Start Auto-play';
        toggleBtn.classList.remove('active');
        stopAutoPlay();
    }
}

// Initialize Product Variants
function initializeProductVariants() {
    // Add click handlers to all variant cards
    document.addEventListener('click', function(e) {
        const viewBtn = e.target.closest('.view-variant');
        if (viewBtn) {
            e.preventDefault();
            const variantCard = viewBtn.closest('.variant-card');
            const productId = variantCard.dataset.product;
            openProductModal(productId);
        }
    });
}

// Open Product Modal
function openProductModal(productId) {
    if (!productModal) return;
    
    // Find product in database
    const product = findProductById(productId);
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    // Populate modal content
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.name;
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalDescription').textContent = product.description;
    
    // Populate specifications
    const specsList = document.getElementById('modalSpecs');
    specsList.innerHTML = '';
    
    // Add specifications
    if (product.specs && product.specs.length > 0) {
        product.specs.forEach(spec => {
            const li = document.createElement('li');
            li.textContent = spec;
            specsList.appendChild(li);
        });
    }
    
    // Add applications if available
    if (product.applications && product.applications.length > 0) {
        const applicationsTitle = document.createElement('h4');
        applicationsTitle.textContent = 'Applications';
        applicationsTitle.style.marginTop = '1.5rem';
        applicationsTitle.style.color = 'var(--primary-color)';
        specsList.appendChild(applicationsTitle);
        
        product.applications.forEach(app => {
            const li = document.createElement('li');
            li.textContent = app;
            li.style.color = 'var(--accent-color)';
            specsList.appendChild(li);
        });
    }
    
    // Store current product
    currentProduct = product;
    
    // Show modal with animation
    productModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Add animation to modal
    const modal = document.querySelector('.modal');
    modal.style.animation = 'fadeInUp 0.5s ease';
}

// Find Product by ID
function findProductById(productId) {
    // Search through all categories
    for (const category in productDatabase) {
        const categoryData = productDatabase[category];
        for (const model of categoryData.models) {
            for (const variant of model.variants) {
                if (variant.id === productId) {
                    return variant;
                }
            }
        }
    }
    return null;
}

// Close Product Modal
function closeProductModal() {
    productModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Reset modal animation
    const modal = document.querySelector('.modal');
    modal.style.animation = '';
}

// Handle Contact Form Submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name')?.value || '',
        email: document.getElementById('email')?.value || '',
        phone: document.getElementById('phone')?.value || '',
        company: document.getElementById('company')?.value || '',
        country: document.getElementById('country')?.value || '',
        product: document.getElementById('product')?.value || '',
        subject: document.getElementById('subject')?.value || '',
        message: document.getElementById('message')?.value || '',
        newsletter: document.getElementById('newsletter')?.checked || false,
        terms: document.getElementById('terms')?.checked || false
    };
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.phone || !formData.message || !formData.terms) {
        alert('Please fill in all required fields and accept the terms.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Phone validation (basic)
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    if (!phoneRegex.test(formData.phone)) {
        alert('Please enter a valid phone number.');
        return;
    }
    
    // In a real application, you would send this to a server
    console.log('Form submitted:', formData);
    
    // Show success message with animation
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span class="btn-text">Sending...</span><span class="btn-icon">⏳</span>';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
            <div style="background: #4CAF50; color: white; padding: 1rem; border-radius: var(--border-radius); margin-bottom: 1rem; text-align: center;">
                <h3 style="color: white; margin-bottom: 0.5rem;">✅ Message Sent Successfully!</h3>
                <p style="margin: 0; opacity: 0.9;">Thank you for your inquiry. Our team will contact you within 24 hours.</p>
            </div>
        `;
        
        // Insert before form
        contactForm.parentNode.insertBefore(successMessage, contactForm);
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Reset form
        contactForm.reset();
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
        
        // Scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
    }, 1500);
}

// Download Brochure Function
function downloadBrochure() {
    if (!currentProduct) return;
    
    // Show downloading message
    const inquireBtn = document.querySelector('.modal-actions .btn-outline');
    if (inquireBtn) {
        const originalText = inquireBtn.textContent;
        inquireBtn.textContent = 'Downloading...';
        inquireBtn.disabled = true;
        
        // Simulate download
        setTimeout(() => {
            // Create a mock brochure content
            const brochureContent = `
                Product: ${currentProduct.name}
                Description: ${currentProduct.description}
                
                Technical Specifications:
                ${currentProduct.specs.join('\n')}
                
                ${currentProduct.applications ? 'Applications:\n' + currentProduct.applications.join('\n') : ''}
                
                For more information, contact:
                Amol Electricals
                contact@amolelectricals.com
                +91 20 2745 6789
            `;
            
            // Create a blob and download link
            const blob = new Blob([brochureContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${currentProduct.name.replace(/\s+/g, '_')}_Brochure.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            // Show success message
            alert('Brochure downloaded successfully!');
            
            // Reset button
            inquireBtn.textContent = originalText;
            inquireBtn.disabled = false;
        }, 1000);
    }
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === '#') return;
        
        // Check if it's a category link on products page
        if (href.startsWith('#') && href.length > 1) {
            const targetId = href.substring(1);
            
            // If on products page and it's a category
            if (catBtns.length > 0 && productDatabase[targetId]) {
                e.preventDefault();
                showCategory(targetId);
                return;
            }
        }
        
        const targetElement = document.querySelector(href);
        if (targetElement) {
            e.preventDefault();
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Initialize animations on scroll
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Observe all cards and sections
    document.querySelectorAll('.feature-card, .stat-item, .value-card, .team-member, .app-card').forEach(el => {
        observer.observe(el);
    });
}

// Initialize when page loads
window.addEventListener('load', function() {
    // Initialize scroll animations
    initScrollAnimations();
    
    // Add loading animation to page
    document.body.classList.add('loaded');
    
    // Handle any initial animations
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 1s ease';
    }
});

// Global function to filter products (for footer links)
window.filterProducts = function(category) {
    if (catBtns.length > 0 && productDatabase[category]) {
        showCategory(category);
        
        // Update active button
        catBtns.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.category === category) {
                btn.classList.add('active');
            }
        });
        
        // Update mobile selector
        if (mobileCategorySelector) {
            mobileCategorySelector.value = category;
        }
        
        // Scroll to products section
        const productsPage = document.querySelector('.products-page');
        if (productsPage) {
            productsPage.scrollIntoView({ behavior: 'smooth' });
        }
    }
};

// Handle page transitions
window.addEventListener('beforeunload', function() {
    document.body.classList.add('page-transition');
});