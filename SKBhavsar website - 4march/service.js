document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.cta-button');
    
    // Add hover animation for mobile devices
    if ('ontouchstart' in window) {
      setInterval(() => {
        button.classList.add('hover-effect');
        
        setTimeout(() => {
          button.classList.remove('hover-effect');
        }, 1200);
      }, 3000);
    }
    
    // Add numeric icons floating in background
    const container = document.querySelector('.cta-container');
    const numbers = ['$', '%', '#', '¢'];
    
    for (let i = 0; i < 5; i++) {
      const numberElement = document.createElement('div');
      numberElement.style.position = 'absolute';
      numberElement.style.color = '#2b2b5e';
      numberElement.style.opacity = '0.03';
      numberElement.style.fontSize = `${Math.random() * 30 + 20}px`;
      numberElement.style.fontWeight = 'bold';
      numberElement.style.top = `${Math.random() * 100}%`;
      numberElement.style.left = `${Math.random() * 100}%`;
      numberElement.style.zIndex = '0';
      numberElement.style.transform = `rotate(${Math.random() * 45 - 22.5}deg)`;
      numberElement.style.animation = `wave ${Math.random() * 4 + 6}s infinite ease-in-out ${Math.random() * 2}s`;
      numberElement.textContent = numbers[Math.floor(Math.random() * numbers.length)];
      container.appendChild(numberElement);
    }
  });