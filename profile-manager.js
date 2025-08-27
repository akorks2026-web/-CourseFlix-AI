// Profile Avatar Manager
class ProfileAvatarManager {
    constructor() {
        this.avatars = [
            {
                id: 1,
                name: 'Avatar 1',
                icon: 'fas fa-user-circle',
                color: '#007BFF'
            },
            {
                id: 2,
                name: 'Avatar 2', 
                icon: 'fas fa-user-astronaut',
                color: '#17A2B8'
            },
            {
                id: 3,
                name: 'Avatar 3',
                icon: 'fas fa-user-ninja',
                color: '#28A745'
            },
            {
                id: 4,
                name: 'Avatar 4',
                icon: 'fas fa-user-tie',
                color: '#FFC107'
            },
            {
                id: 5,
                name: 'Avatar 5',
                icon: 'fas fa-user-graduate',
                color: '#DC3545'
            }
        ];
        
        this.init();
    }
    
    init() {
        this.createAvatarModal();
        this.setupEventListeners();
    }
    
    createAvatarModal() {
        const modalHTML = `
            <div id="avatarModal" class="avatar-modal" style="display: none;">
                <div class="avatar-modal-content">
                    <div class="avatar-modal-header">
                        <h3>Choose Your Profile Avatar</h3>
                        <span class="avatar-close">&times;</span>
                    </div>
                    <div class="avatar-modal-body">
                        <div class="avatar-grid">
                            ${this.avatars.map(avatar => `
                                <div class="avatar-option" data-avatar-id="${avatar.id}">
                                    <i class="${avatar.icon}" style="color: ${avatar.color}"></i>
                                    <span>${avatar.name}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Add CSS styles
        const styles = `
            <style>
                .avatar-modal {
                    position: fixed;
                    z-index: 10000;
                    left: 0;
                    top: 0;
                    width: 100%;
                    height: 100%;
                    background-color: rgba(0, 0, 0, 0.8);
                    backdrop-filter: blur(10px);
                }
                
                .avatar-modal-content {
                    background: rgba(255, 255, 255, 0.05);
                    margin: 5% auto;
                    padding: 0;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    border-radius: 20px;
                    width: 90%;
                    max-width: 500px;
                    backdrop-filter: blur(20px);
                    animation: modalSlideIn 0.3s ease;
                }
                
                @keyframes modalSlideIn {
                    from { opacity: 0; transform: translateY(-50px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                
                .avatar-modal-header {
                    padding: 1.5rem;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                
                .avatar-modal-header h3 {
                    color: #ffffff;
                    margin: 0;
                    font-size: 1.3rem;
                }
                
                .avatar-close {
                    color: #aaa;
                    font-size: 2rem;
                    font-weight: bold;
                    cursor: pointer;
                    transition: color 0.3s ease;
                }
                
                .avatar-close:hover {
                    color: #007BFF;
                }
                
                .avatar-modal-body {
                    padding: 1.5rem;
                }
                
                .avatar-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
                    gap: 1rem;
                }
                
                .avatar-option {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 8px;
                    padding: 1rem;
                    background: rgba(255, 255, 255, 0.05);
                    border: 2px solid rgba(255, 255, 255, 0.1);
                    border-radius: 15px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .avatar-option:hover {
                    background: rgba(0, 123, 255, 0.1);
                    border-color: rgba(0, 123, 255, 0.3);
                    transform: translateY(-3px);
                }
                
                .avatar-option.selected {
                    background: rgba(0, 123, 255, 0.2);
                    border-color: #007BFF;
                }
                
                .avatar-option i {
                    font-size: 2.5rem;
                    transition: transform 0.3s ease;
                }
                
                .avatar-option:hover i {
                    transform: scale(1.1);
                }
                
                .avatar-option span {
                    color: #ffffff;
                    font-size: 0.9rem;
                    font-weight: 500;
                }
            </style>
        `;
        
        if (!document.getElementById('avatarModalStyles')) {
            document.head.insertAdjacentHTML('beforeend', styles.replace('<style>', '<style id="avatarModalStyles">'));
        }
    }
    
    setupEventListeners() {
        const modal = document.getElementById('avatarModal');
        const closeBtn = document.querySelector('.avatar-close');
        
        // Close modal
        closeBtn.addEventListener('click', () => this.hideModal());
        modal.addEventListener('click', (e) => {
            if (e.target === modal) this.hideModal();
        });
        
        // Avatar selection
        document.querySelectorAll('.avatar-option').forEach(option => {
            option.addEventListener('click', (e) => {
                this.selectAvatar(parseInt(e.currentTarget.dataset.avatarId));
            });
        });
    }
    
    showModal() {
        const modal = document.getElementById('avatarModal');
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    
    hideModal() {
        const modal = document.getElementById('avatarModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    selectAvatar(avatarId) {
        const avatar = this.avatars.find(a => a.id === avatarId);
        if (!avatar) return;
        
        // Update user avatar in localStorage
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        currentUser.selectedAvatar = avatar;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Update UI
        this.updateAvatarDisplay(avatar);
        
        // Close modal
        this.hideModal();
        
        // Show success message
        this.showMessage('Profile avatar updated successfully!');
    }
    
    updateAvatarDisplay(avatar) {
        const avatarElements = document.querySelectorAll('#userAvatar, .user-avatar');
        avatarElements.forEach(el => {
            if (el.tagName === 'IMG') {
                // Replace img with icon
                const iconElement = document.createElement('i');
                iconElement.className = `user-avatar-icon ${avatar.icon}`;
                iconElement.style.color = avatar.color;
                iconElement.style.fontSize = '2rem';
                el.parentNode.replaceChild(iconElement, el);
            } else {
                el.className = `user-avatar-icon ${avatar.icon}`;
                el.style.color = avatar.color;
            }
        });
    }
    
    getCurrentAvatar() {
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        return currentUser.selectedAvatar || this.avatars[0];
    }
    
    showMessage(message) {
        // Create temporary message
        const messageEl = document.createElement('div');
        messageEl.className = 'avatar-success-message';
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #28a745, #20c997);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            z-index: 10001;
            animation: slideInRight 0.3s ease;
        `;
        
        document.body.appendChild(messageEl);
        
        // Remove after 3 seconds
        setTimeout(() => {
            messageEl.remove();
        }, 3000);
    }
}

// Initialize avatar manager
const avatarManager = new ProfileAvatarManager();

// Export for global use
window.avatarManager = avatarManager;