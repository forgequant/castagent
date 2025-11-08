// CastAgent Interactive Features

// Configuration
const CONFIG = {
    contractAddress: '0xAA2e32FE3648597aFd568484fE4F8AFbb0b33b07',
    warpcastUrl: 'https://warpcast.com/~/compose',
    tokenName: 'CastAgent',
    tokenSymbol: 'AGNT',
    decimals: 18,
    chainId: 8453 // Base mainnet
};

// DOM Elements
const elements = {
    copyContract: document.getElementById('copyContract'),
    addWallet: document.getElementById('addWallet'),
    copyCast: document.getElementById('copyCast'),
    questText: document.getElementById('questText'),
    contractAddress: document.getElementById('contractAddress')
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Update contract address display
    if (elements.contractAddress) {
        elements.contractAddress.textContent = formatAddress(CONFIG.contractAddress);
    }
    
    // Setup event listeners
    setupEventListeners();
    
    // Setup scroll effects
    setupScrollEffects();
    
    // Setup countdown timer
    setupCountdownTimer();
    
    console.log('🦊 CastAgent loaded successfully');
}

// Event Listeners
function setupEventListeners() {
    // Copy contract address
    if (elements.copyContract) {
        elements.copyContract.addEventListener('click', () => {
            copyToClipboard(CONFIG.contractAddress, 'Contract address');
        });
    }
    
    // Add token to wallet
    if (elements.addWallet) {
        elements.addWallet.addEventListener('click', addTokenToWallet);
    }
    
    // Copy quest text
    if (elements.copyCast) {
        elements.copyCast.addEventListener('click', () => {
            const text = elements.questText.value;
            copyToClipboard(text, 'Quest text');
        });
    }
}

// Copy to Clipboard
async function copyToClipboard(text, label = 'Text') {
    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
        } else {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            document.body.appendChild(textArea);
            textArea.select();
            try {
                document.execCommand('copy');
            } catch (err) {
                console.error('Fallback copy failed:', err);
            }
            document.body.removeChild(textArea);
        }
        
        showNotification(`${label} copied to clipboard!`, 'success');
    } catch (err) {
        console.error('Failed to copy:', err);
        showNotification('Failed to copy. Please try again.', 'error');
    }
}

// Add Token to Wallet (MetaMask)
async function addTokenToWallet() {
    if (typeof window.ethereum === 'undefined') {
        showNotification('Please install MetaMask or another Web3 wallet', 'error');
        return;
    }
    
    try {
        const wasAdded = await window.ethereum.request({
            method: 'wallet_watchAsset',
            params: {
                type: 'ERC20',
                options: {
                    address: CONFIG.contractAddress,
                    symbol: CONFIG.tokenSymbol,
                    decimals: CONFIG.decimals,
                    image: window.location.origin + '/logo.png'
                }
            }
        });
        
        if (wasAdded) {
            showNotification('Token added to wallet!', 'success');
        }
    } catch (err) {
        console.error('Error adding token:', err);
        showNotification('Failed to add token. Please try again.', 'error');
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification styles dynamically
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 100px;
        right: 24px;
        padding: 16px 24px;
        background: var(--card);
        border: 2px solid var(--cyan);
        border-radius: 8px;
        color: white;
        font-weight: 500;
        box-shadow: 0 0 30px rgba(0, 213, 255, 0.5);
        z-index: 1000;
        transform: translateX(400px);
        opacity: 0;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .notification.show {
        transform: translateX(0);
        opacity: 1;
    }
    
    .notification-success {
        border-color: var(--cyan);
        box-shadow: 0 0 30px rgba(0, 213, 255, 0.5);
    }
    
    .notification-error {
        border-color: var(--pink);
        box-shadow: 0 0 30px rgba(255, 0, 128, 0.5);
    }
    
    @media (max-width: 767px) {
        .notification {
            right: 16px;
            left: 16px;
            top: 80px;
        }
    }
`;
document.head.appendChild(notificationStyles);

// Scroll Effects
function setupScrollEffects() {
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        } else {
            header.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe cards
    document.querySelectorAll('.card, .meme-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Countdown Timer
function setupCountdownTimer() {
    const timerDisplay = document.querySelector('.timer-value');
    if (!timerDisplay) return;
    
    // Set next buyback date (example: next Monday)
    const getNextMonday = () => {
        const now = new Date();
        const dayOfWeek = now.getDay();
        const daysUntilMonday = dayOfWeek === 0 ? 1 : 8 - dayOfWeek;
        const nextMonday = new Date(now);
        nextMonday.setDate(now.getDate() + daysUntilMonday);
        nextMonday.setHours(12, 0, 0, 0);
        return nextMonday;
    };
    
    const targetDate = getNextMonday();
    
    const updateTimer = () => {
        const now = new Date();
        const diff = targetDate - now;
        
        if (diff <= 0) {
            timerDisplay.textContent = 'Coming soon...';
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        timerDisplay.textContent = `${days}д ${hours}ч ${minutes}м`;
    };
    
    updateTimer();
    setInterval(updateTimer, 60000); // Update every minute
}

// Utility Functions
function formatAddress(address) {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
        konamiCode = [];
    }
});

function activateEasterEgg() {
    showNotification('🦊 Ultra rare CastAgent NFT unlocked! (jk)', 'success');
    
    // Add rainbow effect to mascot
    const mascot = document.querySelector('.mascot');
    if (mascot) {
        mascot.style.animation = 'rainbow 2s linear infinite, float 6s ease-in-out infinite';
    }
    
    // Add rainbow keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg) drop-shadow(0 0 30px rgba(0, 213, 255, 0.8)); }
            100% { filter: hue-rotate(360deg) drop-shadow(0 0 30px rgba(0, 213, 255, 0.8)); }
        }
    `;
    document.head.appendChild(style);
}

// Log wallet connection status
if (typeof window.ethereum !== 'undefined') {
    window.ethereum.request({ method: 'eth_accounts' }).then(accounts => {
        if (accounts.length > 0) {
            console.log('🦊 Wallet connected:', formatAddress(accounts[0]));
        }
    });
}

// Export for potential future use
window.CastAgent = {
    copyToClipboard,
    addTokenToWallet,
    showNotification,
    config: CONFIG
};
