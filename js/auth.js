// ========================================
// Staff Support Application - Authentication
// ========================================

// Storage keys
const AUTH_STORAGE_KEY = 'staffapp_auth';
const USERS_STORAGE_KEY = 'staffapp_users';

// ========================================
// Mock LINE Users (Demo Mode)
// ========================================
let mockLineUsers = [
    {
        lineUserId: 'U1234567890abcdef',
        displayName: '山田 太郎',
        pictureUrl: null,
        role: 'storeManager'
    },
    {
        lineUserId: 'U2345678901bcdefg',
        displayName: '佐藤 花子',
        pictureUrl: null,
        role: 'staff'
    },
    {
        lineUserId: 'U3456789012cdefgh',
        displayName: '鈴木 一郎',
        pictureUrl: null,
        role: 'staff'
    },
    {
        lineUserId: 'U4567890123defghi',
        displayName: '田中 管理者',
        pictureUrl: null,
        role: 'admin'
    },
    {
        lineUserId: 'U5678901234efghij',
        displayName: '伊藤 美咲',
        pictureUrl: null,
        role: 'manager'
    }
];

// ========================================
// Auth Class
// ========================================
class Auth {
    constructor() {
        this.currentUser = null;
        this.isDemo = true; // Demo mode flag
        this.load();
    }

    // Load session from localStorage
    load() {
        try {
            const data = localStorage.getItem(AUTH_STORAGE_KEY);
            if (data) {
                this.currentUser = JSON.parse(data);
            }
        } catch (e) {
            console.error('Failed to load auth data:', e);
            this.currentUser = null;
        }
    }

    // Save session to localStorage
    save() {
        try {
            if (this.currentUser) {
                localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(this.currentUser));
            } else {
                localStorage.removeItem(AUTH_STORAGE_KEY);
            }
        } catch (e) {
            console.error('Failed to save auth data:', e);
        }
    }

    // Check if user is logged in
    isLoggedIn() {
        return this.currentUser !== null;
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Check if current user has admin/manager role (管理権限)
    isAdmin() {
        return this.currentUser &&
            (this.currentUser.role === 'admin' ||
                this.currentUser.role === 'storeManager' ||
                this.currentUser.role === 'manager');
    }

    // Check if current user is super admin (管理者)
    isSuperAdmin() {
        return this.currentUser && this.currentUser.role === 'admin';
    }

    // Check if current user is store manager or higher (店長以上)
    isStoreManagerOrHigher() {
        return this.currentUser &&
            (this.currentUser.role === 'admin' || this.currentUser.role === 'storeManager');
    }

    // Demo login - select a mock user
    demoLogin(lineUserId) {
        const user = mockLineUsers.find(u => u.lineUserId === lineUserId);
        if (user) {
            this.currentUser = {
                ...user,
                loginAt: new Date().toISOString()
            };
            this.save();
            return true;
        }
        return false;
    }

    // Get mock users for demo login selection
    getMockUsers() {
        return mockLineUsers;
    }

    // Add new user
    addUser(displayName, lineUserId, role) {
        // Check if LINE ID already exists
        if (mockLineUsers.find(u => u.lineUserId === lineUserId)) {
            return { success: false, error: 'このLINE IDは既に登録されています' };
        }

        const newUser = {
            lineUserId,
            displayName,
            pictureUrl: null,
            role
        };
        mockLineUsers.push(newUser);
        return { success: true, user: newUser };
    }

    // Delete user
    deleteUser(lineUserId) {
        const index = mockLineUsers.findIndex(u => u.lineUserId === lineUserId);
        if (index === -1) {
            return { success: false, error: 'ユーザーが見つかりません' };
        }

        const deletedUser = mockLineUsers[index];
        mockLineUsers.splice(index, 1);

        // If deleted user is currently logged in, log them out
        if (this.currentUser && this.currentUser.lineUserId === lineUserId) {
            this.logout();
        }

        return { success: true, user: deletedUser };
    }

    // Update user role
    updateUserRole(lineUserId, newRole) {
        const user = mockLineUsers.find(u => u.lineUserId === lineUserId);
        if (user) {
            user.role = newRole;
            return { success: true, user };
        }
        return { success: false, error: 'ユーザーが見つかりません' };
    }

    // Logout
    logout() {
        this.currentUser = null;
        this.save();
    }

    // Require login - redirect to login page if not logged in
    requireLogin(redirectUrl = null) {
        if (!this.isLoggedIn()) {
            const redirect = redirectUrl || window.location.href;
            window.location.href = `login.html?redirect=${encodeURIComponent(redirect)}`;
            return false;
        }
        return true;
    }

    // Require admin - redirect if not admin
    requireAdmin() {
        if (!this.requireLogin()) return false;

        if (!this.isAdmin()) {
            window.location.href = 'home.html';
            return false;
        }
        return true;
    }

    // Get initial from display name
    getInitial() {
        if (!this.currentUser || !this.currentUser.displayName) return '?';
        return this.currentUser.displayName.charAt(0);
    }
}

// ========================================
// Global Auth Instance
// ========================================
window.AppAuth = new Auth();

// ========================================
// Utility Functions
// ========================================

// Update UI elements based on auth state
function updateAuthUI() {
    const user = window.AppAuth.getCurrentUser();

    // Update welcome message if exists
    const welcomeEl = document.getElementById('welcomeMessage');
    if (welcomeEl && user) {
        welcomeEl.textContent = `ようこそ ${user.displayName}様`;
    }

    // Show/hide admin menu items
    const adminItems = document.querySelectorAll('.admin-menu-item');
    adminItems.forEach(item => {
        item.style.display = window.AppAuth.isAdmin() ? 'block' : 'none';
    });
}

// Check auth on page load (for protected pages)
function checkAuthOnLoad(requireAdmin = false) {
    if (requireAdmin) {
        return window.AppAuth.requireAdmin();
    }
    return window.AppAuth.requireLogin();
}
