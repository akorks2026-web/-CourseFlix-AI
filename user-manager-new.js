// Enhanced User Manager - Rename to user-manager.js
class UserManager {
    constructor() {
        this.currentUser = null;
        this.init();
    }
    
    init() {
        // Wait for Firebase to be ready
        document.addEventListener('DOMContentLoaded', () => {
            if (typeof firebase !== 'undefined') {
                this.auth = firebase.auth();
                this.db = firebase.firestore();
                this.setupAuthListener();
            }
        });
    }
    
    setupAuthListener() {
        this.auth.onAuthStateChanged((user) => {
            this.currentUser = user;
            this.updateUI();
        });
    }
    
    updateUI() {
        const userMenu = document.getElementById('userMenu');
        const guestMenu = document.getElementById('guestMenu');
        const userName = document.getElementById('userName');
        const userAvatar = document.getElementById('userAvatar');
        
        if (this.currentUser && userMenu && guestMenu) {
            // User is logged in
            const displayName = this.currentUser.displayName || 
                               this.currentUser.email.split('@')[0] || 
                               'User';
            
            if (userName) {
                userName.textContent = displayName;
            }
            
            // Update avatar
            this.updateUserAvatar();
            
            // Show user menu, hide guest menu
            userMenu.style.display = 'flex';
            guestMenu.style.display = 'none';
            
        } else if (userMenu && guestMenu) {
            // User is not logged in
            userMenu.style.display = 'none';
            guestMenu.style.display = 'flex';
        }
    }
    
    updateUserAvatar() {
        const userAvatar = document.getElementById('userAvatar');
        if (!userAvatar) return;
        
        // Check if user has selected a custom avatar
        const savedUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        const selectedAvatar = savedUser.selectedAvatar;
        
        if (selectedAvatar) {
            // Use custom avatar icon
            if (userAvatar.tagName === 'IMG') {
                const iconElement = document.createElement('i');
                iconElement.id = 'userAvatar';
                iconElement.className = `user-avatar-icon ${selectedAvatar.icon}`;
                iconElement.style.color = selectedAvatar.color;
                iconElement.style.fontSize = '2rem';
                iconElement.style.cursor = 'pointer';
                iconElement.onclick = () => window.avatarManager?.showModal();
                userAvatar.parentNode.replaceChild(iconElement, userAvatar);
            } else {
                userAvatar.className = `user-avatar-icon ${selectedAvatar.icon}`;
                userAvatar.style.color = selectedAvatar.color;
            }
        } else {
            // Use default avatar or Google photo
            if (this.currentUser.photoURL) {
                if (userAvatar.tagName === 'I') {
                    const imgElement = document.createElement('img');
                    imgElement.id = 'userAvatar';
                    imgElement.className = 'user-avatar';
                    imgElement.src = this.currentUser.photoURL;
                    imgElement.alt = 'User Avatar';
                    imgElement.style.cursor = 'pointer';
                    imgElement.onclick = () => window.avatarManager?.showModal();
                    userAvatar.parentNode.replaceChild(imgElement, userAvatar);
                } else {
                    userAvatar.src = this.currentUser.photoURL;
                }
            } else {
                // Use default icon
                const firstLetter = (this.currentUser.displayName || this.currentUser.email).charAt(0).toUpperCase();
                if (userAvatar.tagName === 'IMG') {
                    const iconElement = document.createElement('i');
                    iconElement.id = 'userAvatar';
                    iconElement.className = 'user-avatar-icon fas fa-user-circle';
                    iconElement.style.color = '#007BFF';
                    iconElement.style.fontSize = '2rem';
                    iconElement.style.cursor = 'pointer';
                    iconElement.onclick = () => window.avatarManager?.showModal();
                    userAvatar.parentNode.replaceChild(iconElement, userAvatar);
                } else {
                    userAvatar.className = 'user-avatar-icon fas fa-user-circle';
                    userAvatar.style.color = '#007BFF';
                }
            }
        }
        
        // Add click event for avatar selection
        const currentAvatar = document.getElementById('userAvatar');
        if (currentAvatar && !currentAvatar.onclick) {
            currentAvatar.onclick = () => window.avatarManager?.showModal();
            currentAvatar.style.cursor = 'pointer';
        }
    }
    
    async signOut() {
        try {
            await this.auth.signOut();
            localStorage.removeItem('currentUser');
            console.log('Successfully signed out');
            
            // Redirect to home page
            if (window.location.pathname !== '/index.html' && !window.location.pathname.endsWith('index.html')) {
                window.location.href = 'index.html';
            }
            
            return true;
        } catch (error) {
            console.error('Sign out error:', error);
            return false;
        }
    }
    
    getCurrentUser() {
        return this.currentUser;
    }
    
    isAuthenticated() {
        return !!this.currentUser;
    }
    
    // Check authentication state (for backward compatibility)
    checkAuthState() {
        return new Promise((resolve) => {
            if (this.auth) {
                const unsubscribe = this.auth.onAuthStateChanged((user) => {
                    unsubscribe();
                    resolve(user);
                });
            } else {
                resolve(null);
            }
        });
    }
}

// Initialize user manager
const userManager = new UserManager();

// Global function for sign out (called by buttons)
window.signOut = async function() {
    const success = await userManager.signOut();
    if (success) {
        // Show success message if available
        if (typeof showSuccessMessage === 'function') {
            showSuccessMessage('Logged out successfully!');
        }
    } else {
        if (typeof showErrorMessage === 'function') {
            showErrorMessage('Error during logout. Please try again.');
        }
    }
};

// Export for use in other files
window.userManager = userManager;
window.checkAuthState = userManager.checkAuthState.bind(userManager);
window.getCurrentUser = userManager.getCurrentUser.bind(userManager);
window.isAuthenticated = userManager.isAuthenticated.bind(userManager);