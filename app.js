// ===== ROYALROUTES JAVASCRIPT =====
// Main JavaScript for RoyalRoutes Travel Platform

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initPreloader();
    initMobileMenu();
    initNavigation();
    initSearch();
    initDestinationCards();
    initFilters();
    initModals();
    initBackToTop();
    initCounters();
    initNewsletterForm();
    initImageLazyLoading();
    initSmoothScrolling();
    initCurrentYear();
    initInteractiveElements();
    initHeroAnimations();
    initHeaderScroll();
    initDestinationFinder();
    initUserDropdown();
    
    // Set up event listeners
    setupEventListeners();
    
    // Log initialization
    console.log('RoyalRoutes platform initialized successfully!');
});

// ===== INITIALIZATION FUNCTIONS =====

// Preloader
function initPreloader() {
    const preloader = document.querySelector('.royal-preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1500);
    }
}

// Mobile Menu
function initMobileMenu() {
    const menuBtn = document.querySelector('.royal-mobile-menu-btn');
    const mobileMenu = document.querySelector('.royal-mobile-menu');
    const closeBtn = document.querySelector('.royal-mobile-close');
    const mobileLinks = document.querySelectorAll('.royal-mobile-nav-item');
    
    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                menuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
        
        // Close menu when clicking on links
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (mobileMenu.classList.contains('active') && 
                !mobileMenu.contains(e.target) && 
                !menuBtn.contains(e.target)) {
                menuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.royal-nav-link');
    const header = document.querySelector('.royal-header');
    
    // Add active state to current page
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
            
            // Update contextual subnav if needed
            updateContextualSubnav(this.dataset.section);
        });
    });
    
    // Contextual subnav
    function updateContextualSubnav(section) {
        const subnavContent = document.querySelector('.royal-subnav-content');
        if (!subnavContent) return;
        
        const content = getSubnavContent(section);
        subnavContent.innerHTML = content;
    }
    
    function getSubnavContent(section) {
        const contentMap = {
            'discover': `
                <div class="royal-subnav-grid">
                    <a href="#" class="royal-subnav-item">
                        <i class="fas fa-star"></i>
                        <span>Top Rated</span>
                    </a>
                    <a href="#" class="royal-subnav-item">
                        <i class="fas fa-fire"></i>
                        <span>Trending</span>
                    </a>
                    <a href="#" class="royal-subnav-item">
                        <i class="fas fa-gem"></i>
                        <span>Hidden Gems</span>
                    </a>
                </div>
            `,
            'destinations': `
                <div class="royal-subnav-grid">
                    <a href="#" class="royal-subnav-item">
                        <i class="fas fa-umbrella-beach"></i>
                        <span>Beach</span>
                    </a>
                    <a href="#" class="royal-subnav-item">
                        <i class="fas fa-mountain"></i>
                        <span>Mountain</span>
                    </a>
                    <a href="#" class="royal-subnav-item">
                        <i class="fas fa-city"></i>
                        <span>City</span>
                    </a>
                </div>
            `,
            'community': `
                <div class="royal-subnav-grid">
                    <a href="#" class="royal-subnav-item">
                        <i class="fas fa-comments"></i>
                        <span>Forums</span>
                    </a>
                    <a href="#" class="royal-subnav-item">
                        <i class="fas fa-camera"></i>
                        <span>Photos</span>
                    </a>
                    <a href="#" class="royal-subnav-item">
                        <i class="fas fa-question-circle"></i>
                        <span>Q&A</span>
                    </a>
                </div>
            `
        };
        
        return contentMap[section] || '';
    }
}

// Search Functionality
function initSearch() {
    const searchInput = document.querySelector('.royal-search-input');
    const searchBtn = document.querySelector('.royal-search-action');
    const searchContainer = document.querySelector('.royal-search-container');
    const suggestionsContainer = document.querySelector('.royal-search-suggestions');
    
    if (!searchInput) return;
    
    // Popular destinations for suggestions
    const popularDestinations = [
        { name: 'Santorini, Greece', type: 'Island' },
        { name: 'Kyoto, Japan', type: 'Cultural' },
        { name: 'Swiss Alps', type: 'Mountain' },
        { name: 'Maldives', type: 'Beach' },
        { name: 'Paris, France', type: 'City' },
        { name: 'Bali, Indonesia', type: 'Island' },
        { name: 'Rome, Italy', type: 'Cultural' },
        { name: 'Dubai, UAE', type: 'Luxury' }
    ];
    
    // Show suggestions on focus
    searchInput.addEventListener('focus', function() {
        showSearchSuggestions();
        searchContainer.classList.add('focused');
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchContainer.contains(e.target)) {
            hideSearchSuggestions();
            searchContainer.classList.remove('focused');
        }
    });
    
    // Search as you type
    searchInput.addEventListener('input', debounce(function(e) {
        const query = e.target.value.trim().toLowerCase();
        if (query.length > 0) {
            showSearchSuggestions(query);
        } else {
            showSearchSuggestions();
        }
    }, 300));
    
    // Handle search button click
    if (searchBtn) {
        searchBtn.addEventListener('click', performSearch);
    }
    
    // Handle Enter key
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    function showSearchSuggestions(query = '') {
        if (!suggestionsContainer) return;
        
        let suggestions = popularDestinations;
        
        if (query) {
            suggestions = popularDestinations.filter(dest => 
                dest.name.toLowerCase().includes(query)
            );
        }
        
        if (suggestions.length > 0) {
            const suggestionsHTML = suggestions.map(dest => `
                <div class="royal-suggestion-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <div class="royal-suggestion-info">
                        <div class="royal-suggestion-name">${dest.name}</div>
                        <div class="royal-suggestion-type">${dest.type}</div>
                    </div>
                </div>
            `).join('');
            
            suggestionsContainer.innerHTML = suggestionsHTML;
            suggestionsContainer.classList.remove('visually-hidden');
            
            // Add click handlers to suggestions
            document.querySelectorAll('.royal-suggestion-item').forEach((item, index) => {
                item.addEventListener('click', () => {
                    searchInput.value = suggestions[index].name;
                    performSearch();
                    hideSearchSuggestions();
                });
            });
        } else {
            suggestionsContainer.innerHTML = '<div class="royal-no-suggestions">No destinations found</div>';
            suggestionsContainer.classList.remove('visually-hidden');
        }
    }
    
    function hideSearchSuggestions() {
        if (suggestionsContainer) {
            suggestionsContainer.classList.add('visually-hidden');
        }
    }
    
    function performSearch() {
        const query = searchInput.value.trim();
        if (query) {
            // Show loading state
            const originalText = searchBtn.innerHTML;
            searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            searchBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // In a real app, this would redirect to search results page
                alert(`Searching for: "${query}"\nIn a real application, this would show search results.`);
                searchBtn.innerHTML = originalText;
                searchBtn.disabled = false;
                searchInput.value = '';
                hideSearchSuggestions();
            }, 1000);
        }
    }
}

// Destination Cards Interaction
function initDestinationCards() {
    const destinationCards = document.querySelectorAll('.royal-destination-card');
    
    destinationCards.forEach(card => {
        // Save button
        const saveBtn = card.querySelector('.royal-card-save');
        if (saveBtn) {
            saveBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const icon = this.querySelector('i');
                if (icon.classList.contains('far')) {
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                    icon.style.color = '#dc3545';
                    showNotification('Destination saved to your favorites!');
                } else {
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    icon.style.color = '';
                    showNotification('Destination removed from favorites.');
                }
            });
        }
        
        // Explore button
        const exploreBtn = card.querySelector('.royal-explore-btn');
        if (exploreBtn) {
            exploreBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const destination = card.querySelector('.royal-card-title').textContent;
                showDestinationModal(destination);
            });
        }
        
        // Quick view button
        const quickViewBtn = card.querySelector('.royal-quick-view');
        if (quickViewBtn) {
            quickViewBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const destination = card.querySelector('.royal-card-title').textContent;
                showDestinationModal(destination);
            });
        }
        
        // Click on card
        card.addEventListener('click', function() {
            const destination = this.querySelector('.royal-card-title').textContent;
            showDestinationModal(destination);
        });
    });
}

// Filters
function initFilters() {
    // Filter tags
    const filterTags = document.querySelectorAll('.royal-filter-tag');
    const destinationCards = document.querySelectorAll('.royal-destination-card');
    
    filterTags.forEach(tag => {
        tag.addEventListener('click', function() {
            // Update active tag
            filterTags.forEach(t => t.classList.remove('royal-tag-active'));
            this.classList.add('royal-tag-active');
            
            const filter = this.dataset.filter;
            
            // Show loading animation
            showLoading();
            
            // Filter cards with delay for animation
            setTimeout(() => {
                destinationCards.forEach(card => {
                    if (filter === 'all' || card.dataset.category.includes(filter)) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 100);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
                
                hideLoading();
            }, 300);
        });
    });
    
    // View toggles
    const viewToggles = document.querySelectorAll('.royal-view-toggle');
    const destinationsGrid = document.getElementById('destinations-grid');
    
    viewToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            // Update active toggle
            viewToggles.forEach(t => t.classList.remove('royal-view-active'));
            this.classList.add('royal-view-active');
            
            const view = this.dataset.view;
            
            // Change grid layout based on view
            if (destinationsGrid) {
                switch(view) {
                    case 'grid':
                        destinationsGrid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(300px, 1fr))';
                        break;
                    case 'list':
                        destinationsGrid.style.gridTemplateColumns = '1fr';
                        break;
                    case 'map':
                        // In a real app, this would show a map
                        showNotification('Map view would be implemented here with a mapping library like Google Maps or Leaflet.');
                        break;
                }
            }
        });
    });
    
    // Price range slider
    const priceSlider = document.querySelector('.royal-range-input');
    const priceDisplay = document.querySelector('.royal-range-current');
    
    if (priceSlider && priceDisplay) {
        priceSlider.addEventListener('input', function() {
            const value = parseInt(this.value);
            const formattedValue = value.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 0
            });
            priceDisplay.textContent = `Selected: ${formattedValue}`;
        });
    }
    
    // Rating filter
    const ratingOptions = document.querySelectorAll('.royal-rating-option');
    
    ratingOptions.forEach(option => {
        option.addEventListener('click', function() {
            ratingOptions.forEach(opt => opt.classList.remove('royal-rating-active'));
            this.classList.add('royal-rating-active');
            
            const minRating = parseFloat(this.dataset.rating);
            filterByRating(minRating);
        });
    });
    
    function filterByRating(minRating) {
        const cards = document.querySelectorAll('.royal-destination-card');
        
        cards.forEach(card => {
            const cardRating = parseFloat(card.dataset.rating);
            
            if (cardRating >= minRating) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                }, 100);
            } else {
                card.style.opacity = '0';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
}

// Modals
function initModals() {
    const modalOverlay = document.querySelector('.royal-modal-overlay');
    const modalCloseBtn = document.querySelector('.royal-modal-close');
    
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }
    
    // Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
}

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.querySelector('.royal-back-to-top');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Counters Animation
function initCounters() {
    const counters = document.querySelectorAll('.royal-counter');
    
    if (counters.length === 0) return;
    
    // Check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Animate counter
    function animateCounter(counter) {
        const target = parseInt(counter.dataset.count);
        const current = parseInt(counter.textContent.replace(/,/g, ''));
        const increment = target / 100;
        
        if (current < target) {
            counter.textContent = Math.ceil(current + increment).toLocaleString();
            setTimeout(() => animateCounter(counter), 20);
        } else {
            counter.textContent = target.toLocaleString();
        }
    }
    
    // Start counters when in viewport
    function startCounters() {
        counters.forEach(counter => {
            if (!counter.classList.contains('animated') && isInViewport(counter)) {
                counter.classList.add('animated');
                animateCounter(counter);
            }
        });
    }
    
    // Initial check
    startCounters();
    
    // Check on scroll
    window.addEventListener('scroll', startCounters);
}

// Newsletter Form
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.royal-newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('.royal-newsletter-input');
            const checkbox = this.querySelector('input[type="checkbox"]');
            
            // Basic validation
            if (!emailInput.value || !emailInput.value.includes('@')) {
                showNotification('Please enter a valid email address.', 'error');
                emailInput.focus();
                return;
            }
            
            if (!checkbox.checked) {
                showNotification('Please agree to receive emails.', 'error');
                checkbox.focus();
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('.royal-newsletter-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
            submitBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                showNotification('Successfully subscribed to the Royal Circle! Welcome aboard.', 'success');
                newsletterForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
}

// Image Lazy Loading
function initImageLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    
                    if (src) {
                        img.setAttribute('src', src);
                        img.removeAttribute('data-src');
                        img.classList.add('loaded');
                    }
                    
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for older browsers
        document.querySelectorAll('img[data-src]').forEach(img => {
            img.setAttribute('src', img.getAttribute('data-src'));
            img.removeAttribute('data-src');
        });
    }
}

// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                const mobileMenu = document.querySelector('.royal-mobile-menu');
                const menuBtn = document.querySelector('.royal-mobile-menu-btn');
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    menuBtn.classList.remove('active');
                    document.body.style.overflow = '';
                }
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Current Year in Footer
function initCurrentYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Interactive Elements
function initInteractiveElements() {
    // Like buttons
    const likeButtons = document.querySelectorAll('.royal-story-like');
    
    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const countElement = this.querySelector('span') || this;
            let count = parseInt(countElement.textContent.match(/\d+/)) || 0;
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                count++;
                this.style.color = '#dc3545';
                icon.style.color = '#dc3545';
                showNotification('Added to your likes!');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                count--;
                this.style.color = '';
                icon.style.color = '';
                showNotification('Removed from likes.');
            }
            
            // Update count
            if (countElement.tagName === 'BUTTON') {
                const text = this.innerHTML;
                const newText = text.replace(/\d+/, count);
                this.innerHTML = newText;
            }
        });
    });
    
    // Book experience buttons
    const bookButtons = document.querySelectorAll('.royal-book-now-btn');
    
    bookButtons.forEach(button => {
        button.addEventListener('click', function() {
            const experienceTitle = this.closest('.royal-experience-card').querySelector('.royal-experience-title').textContent;
            showBookingModal(experienceTitle);
        });
    });
    
    // Load more button
    const loadMoreBtn = document.querySelector('.royal-load-more-btn');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Show loading state
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            this.disabled = true;
            
            // Simulate loading more content
            setTimeout(() => {
                // In a real app, this would load more destinations from an API
                showNotification('More destinations loaded! (This is a demo - in a real app, more content would appear here.)');
                this.innerHTML = originalText;
                this.disabled = false;
                
                // Hide the button after a few clicks (demo behavior)
                const clickCount = parseInt(this.dataset.clicks || '0') + 1;
                this.dataset.clicks = clickCount;
                
                if (clickCount >= 2) {
                    this.style.display = 'none';
                    showNotification('All destinations loaded!');
                }
            }, 1500);
        });
    }
}

// Hero Animations
function initHeroAnimations() {
    // Rotating hero images
    const heroImages = document.querySelectorAll('.royal-hero-image');
    let currentImageIndex = 0;
    
    if (heroImages.length > 1) {
        setInterval(() => {
            heroImages.forEach((img, index) => {
                img.style.opacity = index === currentImageIndex ? '0.2' : '0';
            });
            
            currentImageIndex = (currentImageIndex + 1) % heroImages.length;
        }, 5000);
    }
    
    // Rotating words in subtitle
    const rotatingWords = document.querySelectorAll('.royal-rotating-word');
    let currentWordIndex = 0;
    
    if (rotatingWords.length > 1) {
        setInterval(() => {
            rotatingWords.forEach((word, index) => {
                word.style.opacity = index === currentWordIndex ? '1' : '0';
                word.style.transform = index === currentWordIndex ? 'translateY(0)' : 'translateY(20px)';
            });
            
            currentWordIndex = (currentWordIndex + 1) % rotatingWords.length;
        }, 4000);
    }
}

// Header Scroll Effect
function initHeaderScroll() {
    const header = document.querySelector('.royal-header');
    
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// Destination Finder
function initDestinationFinder() {
    const finderTabs = document.querySelectorAll('.royal-finder-tab');
    const dateInputs = document.querySelectorAll('.royal-date-input');
    const finderButton = document.querySelector('.royal-finder-button');
    
    // Tab switching
    finderTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            finderTabs.forEach(t => t.classList.remove('royal-tab-active'));
            this.classList.add('royal-tab-active');
        });
    });
    
    // Date inputs - in a real app, you'd use a date picker library
    dateInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.type = 'date';
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.type = 'text';
            }
        });
    });
    
    // Finder button
    if (finderButton) {
        finderButton.addEventListener('click', function() {
            const destinationInput = document.querySelector('.royal-destination-input');
            const checkInInput = document.querySelectorAll('.royal-date-input')[0];
            const checkOutInput = document.querySelectorAll('.royal-date-input')[1];
            const guestsSelect = document.querySelector('.royal-guests-select');
            
            // Basic validation
            if (!destinationInput.value) {
                showNotification('Please enter a destination.', 'error');
                destinationInput.focus();
                return;
            }
            
            // Show loading state
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
            this.disabled = true;
            
            // Simulate search
            setTimeout(() => {
                const searchDetails = {
                    destination: destinationInput.value,
                    checkIn: checkInInput.value || 'Any date',
                    checkOut: checkOutInput.value || 'Any date',
                    guests: guestsSelect ? guestsSelect.value : '2 Travelers'
                };
                
                showNotification(`Searching for royal experiences in ${searchDetails.destination} for ${searchDetails.guests}. In a real app, this would show search results.`);
                
                this.innerHTML = originalText;
                this.disabled = false;
            }, 1500);
        });
    }
}

// User Dropdown
function initUserDropdown() {
    const userAction = document.querySelector('.royal-user-action');
    const userDropdown = document.querySelector('.royal-user-dropdown');
    
    if (userAction && userDropdown) {
        userAction.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.classList.toggle('active');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!userAction.contains(e.target) && !userDropdown.contains(e.target)) {
                userDropdown.classList.remove('active');
            }
        });
        
        // Prevent dropdown from closing when clicking inside
        userDropdown.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
}

// ===== HELPER FUNCTIONS =====

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.royal-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `royal-notification royal-notification-${type}`;
    notification.innerHTML = `
        <div class="royal-notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="royal-notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Add styles if not already added
    if (!document.querySelector('#royal-notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'royal-notification-styles';
        styles.textContent = `
            .royal-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                border-radius: 12px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
                padding: 15px 20px;
                display: flex;
                align-items: center;
                gap: 15px;
                z-index: 9999;
                transform: translateX(150%);
                transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                max-width: 400px;
            }
            .royal-notification.active {
                transform: translateX(0);
            }
            .royal-notification-success {
                border-left: 4px solid #28a745;
            }
            .royal-notification-error {
                border-left: 4px solid #dc3545;
            }
            .royal-notification-info {
                border-left: 4px solid #D4AF37;
            }
            .royal-notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
                flex: 1;
            }
            .royal-notification-content i {
                font-size: 1.2rem;
            }
            .royal-notification-success .royal-notification-content i {
                color: #28a745;
            }
            .royal-notification-error .royal-notification-content i {
                color: #dc3545;
            }
            .royal-notification-info .royal-notification-content i {
                color: #D4AF37;
            }
            .royal-notification-close {
                background: none;
                border: none;
                color: #718096;
                cursor: pointer;
                font-size: 1rem;
                transition: color 0.2s;
            }
            .royal-notification-close:hover {
                color: #2D3748;
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Show notification with animation
    setTimeout(() => {
        notification.classList.add('active');
    }, 10);
    
    // Auto-remove after 5 seconds
    const autoRemove = setTimeout(() => {
        closeNotification(notification);
    }, 5000);
    
    // Close button
    const closeBtn = notification.querySelector('.royal-notification-close');
    closeBtn.addEventListener('click', () => {
        clearTimeout(autoRemove);
        closeNotification(notification);
    });
    
    function closeNotification(notificationElement) {
        notificationElement.classList.remove('active');
        setTimeout(() => {
            if (notificationElement.parentNode) {
                notificationElement.parentNode.removeChild(notificationElement);
            }
        }, 400);
    }
}

// Show destination modal
function showDestinationModal(destinationName) {
    const modalContent = document.querySelector('.royal-modal-content');
    const modalOverlay = document.querySelector('.royal-modal-overlay');
    
    if (!modalContent || !modalOverlay) return;
    
    // Create modal content
    modalContent.innerHTML = `
        <div class="royal-modal-destination">
            <div class="royal-modal-header">
                <h2>${destinationName}</h2>
                <div class="royal-modal-rating">
                    <div class="royal-stars">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star-half-alt"></i>
                    </div>
                    <span class="royal-modal-rating-text">4.8 (2.4k reviews)</span>
                </div>
            </div>
            
            <div class="royal-modal-image">
                <img src="https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80" alt="${destinationName}">
            </div>
            
            <div class="royal-modal-details">
                <div class="royal-modal-description">
                    <h3>About this Destination</h3>
                    <p>Experience the ultimate luxury in ${destinationName}. This handpicked destination offers exclusive access, private tours, and royal treatment throughout your stay.</p>
                    <p>From private yacht tours to gourmet dining experiences, every moment is curated for the discerning traveler.</p>
                </div>
                
                <div class="royal-modal-features">
                    <h3>Included Features</h3>
                    <ul>
                        <li><i class="fas fa-check"></i> Private airport transfers</li>
                        <li><i class="fas fa-check"></i> Luxury accommodation</li>
                        <li><i class="fas fa-check"></i> Personal concierge service</li>
                        <li><i class="fas fa-check"></i> Exclusive access to attractions</li>
                        <li><i class="fas fa-check"></i> Gourmet dining experiences</li>
                    </ul>
                </div>
                
                <div class="royal-modal-pricing">
                    <h3>Pricing</h3>
                    <div class="royal-modal-price">
                        <span class="royal-modal-price-amount">$4,200</span>
                        <span class="royal-modal-price-detail">per person (7 nights)</span>
                    </div>
                    <p class="royal-modal-price-note">All inclusive. Price varies by season and availability.</p>
                </div>
            </div>
            
            <div class="royal-modal-actions">
                <button class="royal-modal-save">
                    <i class="far fa-heart"></i>
                    Save for Later
                </button>
                <button class="royal-modal-book">
                    <i class="fas fa-calendar-check"></i>
                    Book Now
                </button>
            </div>
        </div>
    `;
    
    // Show modal
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Add event listeners to modal buttons
    const saveBtn = modalContent.querySelector('.royal-modal-save');
    const bookBtn = modalContent.querySelector('.royal-modal-book');
    
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                showNotification(`${destinationName} saved to your favorites!`);
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                showNotification(`${destinationName} removed from favorites.`);
            }
        });
    }
    
    if (bookBtn) {
        bookBtn.addEventListener('click', function() {
            showBookingModal(destinationName);
        });
    }
}

// Show booking modal
function showBookingModal(experienceName) {
    const modalContent = document.querySelector('.royal-modal-content');
    const modalOverlay = document.querySelector('.royal-modal-overlay');
    
    if (!modalContent || !modalOverlay) return;
    
    modalContent.innerHTML = `
        <div class="royal-modal-booking">
            <div class="royal-modal-header">
                <h2>Book ${experienceName}</h2>
                <p>Complete your booking details below</p>
            </div>
            
            <form class="royal-booking-form">
                <div class="royal-form-group">
                    <label for="booking-name">Full Name</label>
                    <input type="text" id="booking-name" placeholder="Enter your full name" required>
                </div>
                
                <div class="royal-form-group">
                    <label for="booking-email">Email Address</label>
                    <input type="email" id="booking-email" placeholder="Enter your email" required>
                </div>
                
                <div class="royal-form-group">
                    <label for="booking-phone">Phone Number</label>
                    <input type="tel" id="booking-phone" placeholder="Enter your phone number" required>
                </div>
                
                <div class="royal-form-row">
                    <div class="royal-form-group">
                        <label for="booking-date">Preferred Date</label>
                        <input type="date" id="booking-date" required>
                    </div>
                    
                    <div class="royal-form-group">
                        <label for="booking-guests">Number of Guests</label>
                        <select id="booking-guests" required>
                            <option value="1">1 Guest</option>
                            <option value="2" selected>2 Guests</option>
                            <option value="3">3 Guests</option>
                            <option value="4">4 Guests</option>
                            <option value="5+">5+ Guests</option>
                        </select>
                    </div>
                </div>
                
                <div class="royal-form-group">
                    <label for="booking-special">Special Requests (Optional)</label>
                    <textarea id="booking-special" placeholder="Any special requirements or requests..." rows="3"></textarea>
                </div>
                
                <div class="royal-booking-summary">
                    <h3>Booking Summary</h3>
                    <div class="royal-summary-details">
                        <div class="royal-summary-item">
                            <span>Experience</span>
                            <span>${experienceName}</span>
                        </div>
                        <div class="royal-summary-item">
                            <span>Price</span>
                            <span class="royal-summary-price">$4,200</span>
                        </div>
                        <div class="royal-summary-item royal-summary-total">
                            <span>Total</span>
                            <span class="royal-summary-total-price">$4,200</span>
                        </div>
                    </div>
                </div>
                
                <div class="royal-booking-actions">
                    <button type="button" class="royal-booking-cancel" onclick="closeModal()">Cancel</button>
                    <button type="submit" class="royal-booking-submit">
                        <i class="fas fa-lock"></i>
                        Confirm Booking
                    </button>
                </div>
            </form>
        </div>
    `;
    
    // Show modal
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Handle form submission
    const bookingForm = modalContent.querySelector('.royal-booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading state
            const submitBtn = this.querySelector('.royal-booking-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            submitBtn.disabled = true;
            
            // Simulate booking process
            setTimeout(() => {
                closeModal();
                showNotification(`Successfully booked ${experienceName}! A confirmation email has been sent.`, 'success');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
}

// Close modal
function closeModal() {
    const modalOverlay = document.querySelector('.royal-modal-overlay');
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Show loading indicator
function showLoading() {
    const loadingIndicator = document.querySelector('.royal-loading-indicator');
    if (loadingIndicator) {
        loadingIndicator.classList.add('active');
    }
}

// Hide loading indicator
function hideLoading() {
    const loadingIndicator = document.querySelector('.royal-loading-indicator');
    if (loadingIndicator) {
        loadingIndicator.classList.remove('active');
    }
}

// ===== EVENT LISTENERS SETUP =====
function setupEventListeners() {
    // Prevent form submission on Enter key in search
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
            const activeElement = document.activeElement;
            if (activeElement && activeElement.type === 'text' && activeElement.closest('form')) {
                e.preventDefault();
            }
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', debounce(function() {
        // Re-initialize counters if needed
        initCounters();
    }, 250));
}

// ===== EXPORT FUNCTIONS FOR GLOBAL ACCESS =====
// Some functions need to be accessible from inline onclick handlers
window.closeModal = closeModal;
window.showNotification = showNotification;