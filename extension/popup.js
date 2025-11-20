// Popup script for LeetCode AI Assistant
document.addEventListener('DOMContentLoaded', async () => {
  const statusIndicator = document.getElementById('status-indicator');
  const statusText = document.getElementById('status-text');

  // Add loading animation with cool effect
  statusText.textContent = '🔄 Checking connection...';
  statusIndicator.style.animation = 'pulse 1.5s ease-in-out infinite';

  // Check backend connection with timeout
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3000);

  try {
    const response = await fetch('http://localhost:3000/api/health', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      // Cool animation for status change
      statusIndicator.style.animation = 'none';
      statusIndicator.style.transform = 'scale(0.9) rotateY(90deg)';
      statusIndicator.style.opacity = '0.5';
      
      setTimeout(() => {
        statusIndicator.classList.remove('disconnected');
        statusIndicator.classList.add('connected');
        statusIndicator.style.transform = 'scale(1) rotateY(0deg)';
        statusIndicator.style.opacity = '1';
        statusText.textContent = '✅ Connected to backend';
        
        // Add success pulse
        statusIndicator.style.animation = 'pulseSuccess 0.6s ease-out';
      }, 200);
    } else {
      throw new Error('Backend not responding');
    }
  } catch (error) {
    clearTimeout(timeoutId);
    console.error('Connection error:', error);
    
    // Cool animation for error state
    statusIndicator.style.animation = 'none';
    statusIndicator.style.transform = 'scale(0.9)';
    statusIndicator.style.opacity = '0.7';
    
    setTimeout(() => {
      statusIndicator.classList.remove('connected');
      statusIndicator.classList.add('disconnected');
      statusIndicator.style.transform = 'scale(1)';
      statusIndicator.style.opacity = '1';
      
      if (error.name === 'AbortError') {
        statusText.textContent = '⏱️ Connection timeout. Is server running?';
      } else {
        statusText.textContent = '❌ Backend not connected. Start the server!';
      }
      
      // Add error shake
      statusIndicator.style.animation = 'shake 0.5s ease-out';
    }, 200);
  }
  
  // Enhanced hover effects with ripple
  const featureItems = document.querySelectorAll('.feature-list li');
  featureItems.forEach((item, index) => {
    item.addEventListener('mouseenter', function(e) {
      // Create ripple effect
      const ripple = document.createElement('div');
      ripple.style.position = 'absolute';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'rgba(102, 126, 234, 0.3)';
      ripple.style.width = '0px';
      ripple.style.height = '0px';
      ripple.style.left = e.offsetX + 'px';
      ripple.style.top = e.offsetY + 'px';
      ripple.style.transform = 'translate(-50%, -50%)';
      ripple.style.animation = 'ripple 0.6s ease-out';
      ripple.style.pointerEvents = 'none';
      this.appendChild(ripple);
      
      setTimeout(() => ripple.remove(), 600);
    });
    
    // Stagger animation on load
    setTimeout(() => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(20px)';
      setTimeout(() => {
        item.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }, index * 100);
    }, 100);
  });
  
  // Add CSS animations dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    @keyframes pulseSuccess {
      0% { transform: scale(1); }
      50% { transform: scale(1.1); box-shadow: 0 0 30px rgba(16, 185, 129, 0.6); }
      100% { transform: scale(1); }
    }
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      75% { transform: translateX(5px); }
    }
    @keyframes ripple {
      to {
        width: 200px;
        height: 200px;
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
});

