// ========================================
// Staff Support Application - Core App Logic
// ========================================

// ========================================
// Slide Menu Functions
// ========================================
function initSlideMenu() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const menuOverlay = document.getElementById('menuOverlay');
    const slideMenu = document.getElementById('slideMenu');

    if (!hamburgerBtn || !menuOverlay || !slideMenu) return;

    // Open menu
    hamburgerBtn.addEventListener('click', () => {
        menuOverlay.classList.add('active');
        slideMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Close menu on overlay click
    menuOverlay.addEventListener('click', () => {
        closeSlideMenu();
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSlideMenu();
        }
    });

    // Swipe to close
    let touchStartX = 0;
    slideMenu.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    });

    slideMenu.addEventListener('touchmove', (e) => {
        const touchX = e.touches[0].clientX;
        const diff = touchStartX - touchX;

        if (diff > 50) {
            closeSlideMenu();
        }
    });
}

function closeSlideMenu() {
    const menuOverlay = document.getElementById('menuOverlay');
    const slideMenu = document.getElementById('slideMenu');

    if (menuOverlay) menuOverlay.classList.remove('active');
    if (slideMenu) slideMenu.classList.remove('active');
    document.body.style.overflow = '';
}

// ========================================
// Dropdown Menu Functions
// ========================================
function initDropdownMenu() {
    const moreMenuBtn = document.getElementById('moreMenuBtn');
    const dropdownMenu = document.getElementById('dropdownMenu');

    if (!moreMenuBtn || !dropdownMenu) return;

    moreMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownMenu.classList.toggle('active');
    });

    // Close on outside click
    document.addEventListener('click', () => {
        dropdownMenu.classList.remove('active');
    });
}

// ========================================
// Navigation Functions
// ========================================
function navigateTo(page) {
    // Get base path
    const isInPagesDir = window.location.pathname.includes('/pages/');
    const basePath = isInPagesDir ? '../' : './';

    const routes = {
        'home': 'pages/home.html',
        'manual': 'pages/manual.html',
        'inventory': 'pages/inventory.html',
        'about': 'pages/about.html',
        'menu': 'index.html'
    };

    const path = routes[page];
    if (path) {
        window.location.href = basePath + path;
    }
}

function goBack() {
    if (document.referrer && document.referrer.includes(window.location.host)) {
        history.back();
    } else {
        navigateTo('home');
    }
}

// ========================================
// Popup Functions
// ========================================
function showPopup(popupId) {
    const popup = document.getElementById(popupId);
    if (popup) {
        popup.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function hidePopup(popupId) {
    const popup = document.getElementById(popupId);
    if (popup) {
        popup.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function initPopups() {
    // Close popup on overlay click
    document.querySelectorAll('.popup-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });
}

// ========================================
// Importance Color Helpers
// ========================================
function getImportanceClass(importance) {
    switch (importance) {
        case 'high': return 'card--importance-high';
        case 'medium': return 'card--importance-medium';
        case 'low': return 'card--importance-low';
        default: return '';
    }
}

// ========================================
// Avatar Rendering
// ========================================
function renderAvatar(staff, size = '') {
    const sizeClass = size ? `avatar--${size}` : '';
    return `<div class="avatar ${sizeClass}">${staff.initial}</div>`;
}

function renderReaderAvatars(readerIds, maxShow = 5) {
    const readers = readerIds.slice(0, maxShow).map(id => {
        const staff = window.AppData.helpers.getStaffById(id);
        return staff ? `<div class="reader-avatar">${staff.initial}</div>` : '';
    }).join('');

    const remaining = readerIds.length - maxShow;
    const moreIndicator = remaining > 0
        ? `<div class="reader-avatar">+${remaining}</div>`
        : '';

    return readers + moreIndicator;
}

// ========================================
// Admin Menu Functions
// ========================================
function showAdminMenuItems() {
    // Check if AppAuth is available and user is admin
    if (window.AppAuth && window.AppAuth.isAdmin()) {
        document.querySelectorAll('.admin-menu-item').forEach(el => {
            el.style.display = 'block';
        });
    }
}

// ========================================
// Logout Functions
// ========================================
function handleLogout() {
    // Confirm logout
    if (confirm('ログアウトしますか？')) {
        // Clear authentication session
        if (window.AppAuth && window.AppAuth.logout) {
            window.AppAuth.logout();
        }

        // Clear any LINE login tokens from localStorage
        localStorage.removeItem('staffapp_auth');
        localStorage.removeItem('lineAccessToken');
        localStorage.removeItem('lineIdToken');

        // Redirect to login page (replace history to prevent back navigation)
        window.location.replace('login.html');
    }
}

// ========================================
// Initialization
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    initSlideMenu();
    initDropdownMenu();
    initPopups();
    showAdminMenuItems();

    // Mark current page in menu
    const currentPath = window.location.pathname;
    document.querySelectorAll('.menu-item').forEach(item => {
        const href = item.getAttribute('href');
        if (href && currentPath.includes(href.replace('../', '').replace('./', ''))) {
            item.classList.add('active');
        }
    });
});

// Export for use in other scripts
window.App = {
    navigateTo,
    goBack,
    showPopup,
    hidePopup,
    closeSlideMenu,
    getImportanceClass,
    renderAvatar,
    renderReaderAvatars,
    handleLogout
};
