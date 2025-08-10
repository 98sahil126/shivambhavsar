


 
 // Record the start time when the script loads
 const startTime = new Date().getTime();
        
 window.addEventListener('load', function() {
     const loader = document.getElementById('loader');
     const loaderMask = document.getElementById('loaderMask');
     const minimumLoadingTime = 2000; // 2 seconds in milliseconds
     
     // Calculate how long to wait before hiding the loader
     const currentTime = new Date().getTime();
     const elapsedTime = currentTime - startTime;
     const remainingTime = Math.max(minimumLoadingTime - elapsedTime, 0);
     
     // Wait for the remaining time before starting the fade out sequence
     setTimeout(() => {
         // First fade out the loader
         loader.classList.add('fade-out');
         
         // Then fade out the mask after a delay
         setTimeout(() => {
             loaderMask.classList.add('fade-out');
             
             // Remove the elements from DOM after animation completes
             setTimeout(() => {
                 loaderMask.style.display = 'none';
             }, 300); // matches transition duration
         }, 350);
     }, remainingTime);
 });




//  text reveal animation

  
  window.addEventListener('load', function() {
    // Get the h1 element
    const title = document.querySelector('.revealer h1');
    
    // Add the animation class after 2 seconds
    setTimeout(() => {
        title.classList.add('animate');
    }, 2000); // 2000 milliseconds = 2 seconds
});












document.addEventListener('DOMContentLoaded', function() {
    // Store references to frequently used elements
    const navLinks = document.querySelectorAll('.nav-link');
    const dropdownLinks = document.querySelectorAll('.dropdown-link');
    const checkbox = document.getElementById('check');
    const navBtn = document.querySelector('.nav-btn');
    const hamburgerContainer = document.querySelector('.hamburger-menu-container');
  
    // Function to toggle icon rotation
    function toggleIconRotation(link, show) {
        const icon = link.querySelector('i');
        if (icon) {
            icon.style.transform = show ? 'rotate(0deg)' : 'rotate(-90deg)';
            // Removed the transition property to let CSS handle it
        }
    }
    
    // Function to close all dropdowns
    function closeAllDropdowns() {
        document.querySelectorAll('.dropdown').forEach(dropdown => {
            dropdown.style.display = 'none';
        });
        // Reset all icons
        document.querySelectorAll('.nav-link > a > i, .dropdown-link > a > i').forEach(icon => {
            icon.style.transform = 'rotate(-90deg)';
        });
    }
  
    // Function to close hamburger menu
    function closeHamburgerMenu() {
        checkbox.checked = false;
        closeAllDropdowns();
    }
  
    // Function to handle outside touches/clicks
    function handleOutsideInteraction(e) {
        if (window.innerWidth <= 920) {
            // Don't close if interacting with checkbox, nav-btn, or hamburger menu
            if (!checkbox.contains(e.target) && 
                !navBtn.contains(e.target) && 
                !hamburgerContainer.contains(e.target)) {
                closeHamburgerMenu();
            }
            // Handle dropdown closing
            else if (!e.target.closest('.nav-links') && !isSimpleLink(e.target)) {
                closeAllDropdowns();
            }
        }
    }
  
    // Handle mobile nav link clicks/touches
    navLinks.forEach(link => {
        const linkAnchor = link.querySelector('a');
        const dropdown = link.querySelector('.dropdown');
  
        ['click', 'touchstart'].forEach(eventType => {
            linkAnchor.addEventListener(eventType, function(e) {
                if (window.innerWidth <= 920) {
                    // Only prevent default if there's a dropdown
                    if (dropdown) {
                        e.preventDefault();
                        e.stopPropagation();
  
                        // Close other top-level dropdowns and reset their icons
                        navLinks.forEach(otherLink => {
                            if (otherLink !== link) {
                                const otherDropdown = otherLink.querySelector('.dropdown');
                                if (otherDropdown) {
                                    otherDropdown.style.display = 'none';
                                    toggleIconRotation(otherLink.querySelector('a'), false);
                                }
                            }
                        });
  
                        // Toggle current dropdown
                        const isVisible = dropdown.style.display === 'block';
                        closeAllDropdowns();
                        if (!isVisible) {
                            dropdown.style.display = 'block';
                            toggleIconRotation(linkAnchor, true);
                        }
                    }
                }
            }, { passive: false });
        });
    });
  
    // Handle dropdown link clicks/touches
    dropdownLinks.forEach(link => {
        const linkAnchor = link.querySelector('a');
        const subDropdown = link.querySelector('.dropdown');
  
        ['click', 'touchstart'].forEach(eventType => {
            linkAnchor.addEventListener(eventType, function(e) {
                if (window.innerWidth <= 920) {
                    // Only prevent default if there's a subdropdown
                    if (subDropdown) {
                        e.preventDefault();
                        e.stopPropagation();
  
                        // Close sibling dropdowns and reset their icons
                        const siblings = link.parentElement.children;
                        Array.from(siblings).forEach(sibling => {
                            if (sibling !== link) {
                                const siblingDropdown = sibling.querySelector('.dropdown');
                                if (siblingDropdown) {
                                    siblingDropdown.style.display = 'none';
                                    const siblingAnchor = sibling.querySelector('a');
                                    toggleIconRotation(siblingAnchor, false);
                                }
                            }
                        });
  
                        // Toggle current dropdown and icon
                        const isVisible = subDropdown.style.display === 'block';
                        subDropdown.style.display = isVisible ? 'none' : 'block';
                        toggleIconRotation(linkAnchor, !isVisible);
                    }
                }
            }, { passive: false });
        });
    });
  
    // Check if an element has a dropdown
    function hasDropdown(element) {
        return element.querySelector('.dropdown') !== null;
    }
  
    // Check if element is a simple link
    function isSimpleLink(element) {
        return element.tagName.toLowerCase() === 'a' && !hasDropdown(element.parentElement);
    }
  
    // Add both click and touch event listeners for outside interactions
    ['click', 'touchstart'].forEach(eventType => {
        document.addEventListener(eventType, handleOutsideInteraction, { passive: false });
    });
  
    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            if (window.innerWidth > 920) {
                // Reset all dropdown displays and icons
                document.querySelectorAll('.dropdown').forEach(dropdown => {
                    dropdown.style = '';
                });
                document.querySelectorAll('.nav-link > a > i, .dropdown-link > a > i').forEach(icon => {
                    icon.style.transform = '';
                });
            }
        }, 250);
    });
  
    // Handle hamburger menu checkbox
    checkbox.addEventListener('change', function() {
        if (!this.checked) {
            closeAllDropdowns();
        }
    });
  });





//   position aware button animation
  
document.querySelector('.btn-posnawr').addEventListener('mousemove', function(e) {
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    this.querySelector('span').style.left = x + 'px';
    this.querySelector('span').style.top = y + 'px';
  });
  



// animation on scroll

AOS.init({
    duration: 1200,
  })

  
//   herobox

    
document.addEventListener('DOMContentLoaded', function() {
    // Initial setup for word animation with delay
    const words = document.querySelectorAll('.word');
    
    // Set initial word to be visible after 2 second delay
    setTimeout(function() {
        words[0].style.opacity = 1;
        words[0].style.transform = 'translateY(0) scale(1)';
    }, 2000);
    
    // Button extra effects on hover
    const ctaButton = document.querySelector('.cta-button');
    ctaButton.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    });
    
    // Add subtle parallax effect on mouse move
    const heroContainer = document.querySelector('.hero-container');
    const profileImage = document.querySelector('.profile-image');
    const bgShape = document.querySelector('.bg-shape');
    
    heroContainer.addEventListener('mousemove', function(e) {
        if (window.innerWidth > 768) { // Only apply parallax on larger screens
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            // Smoother, more subtle parallax movement
            profileImage.style.transform = `translateX(${x * 15 - 7.5}px) translateY(${y * 15 - 7.5}px)`;
            bgShape.style.transform = `translateX(${x * -10 + 5}px) translateY(${y * -10 + 5}px)`;
        }
    });
    
    // Fix for responsive behavior
    function handleResponsiveLayout() {
        const windowWidth = window.innerWidth;
        const quoteContainer = document.querySelector('.quote-container');
        const dynamicWord = document.querySelector('.dynamic-word');
        const words = document.querySelectorAll('.word');
        
        if (windowWidth <= 480) {
            // Ensure proper positioning on mobile
            words.forEach(word => {
                word.style.position = 'absolute';
                word.style.width = '100%';
                word.style.textAlign = 'center';
            });
        } else {
            // Reset for larger screens
            words.forEach(word => {
                word.style.position = 'absolute';
                word.style.width = '';
                word.style.textAlign = '';
            });
        }
    }
    
    // Run on load and resize
    handleResponsiveLayout();
    window.addEventListener('resize', handleResponsiveLayout);
    
    // Handle animations separately for mobile and desktop
    function handleAnimations() {
        const windowWidth = window.innerWidth;
        
        // Reset any inline styles that might interfere with animations
        if (windowWidth > 480) {
            // Remove mobile-specific animation classes if present
            words.forEach(word => {
                word.classList.remove('active');
            });
        }
    }
    
    // Run the animation handler on resize
    window.addEventListener('resize', handleAnimations);
    handleAnimations();
    
    // Ensure proper animation reset when window is resized
    window.addEventListener('resize', function() {
        // Retrigger animations or adjust as needed
        const windowWidth = window.innerWidth;
        
        // Force redraw of animations when switching between mobile and desktop
        if (windowWidth <= 480 || windowWidth > 480) {
            const dynamicWord = document.querySelector('.dynamic-word');
            dynamicWord.style.display = 'none';
            setTimeout(function() {
                dynamicWord.style.display = '';
            }, 10);
        }
    });
    
    // Handle window resize end (debounced)
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // This code runs after resize completes
            handleResponsiveLayout();
            handleAnimations();
        }, 250);
    });
});






  // about us
  class ImageCarousel {
    constructor() {
      this.carousel = document.querySelector('.image-carousel');
      this.slidesContainer = this.carousel.querySelector('.carousel-slides');
      
      this.images = [
        'images/CA Shivam Bhavsar cover.jpeg',
        'images/office img1.jpg',
        'images/office img2.jpg'
      ];
      
      this.currentIndex = 0;
      this.autoPlayInterval = null;
      
      this.init();
    }
    
    init() {
      // Create slides
      this.images.forEach((src, index) => {
        const slide = document.createElement('div');
        slide.className = `carousel-slide ${index === 0 ? 'active' : ''}`;
        
        const img = document.createElement('img');
        img.src = src;
        img.alt = `Office image ${index + 1}`;
        
        slide.appendChild(img);
        this.slidesContainer.appendChild(slide);
      });
      
      // Start autoplay
      this.startAutoPlay();
    }
    
    goToSlide(index) {
      const slides = this.slidesContainer.querySelectorAll('.carousel-slide');
      
      slides[this.currentIndex].classList.remove('active');
      this.currentIndex = index;
      slides[this.currentIndex].classList.add('active');
    }
    
    getNextIndex() {
      return (this.currentIndex + 1) % this.images.length;
    }
    
    startAutoPlay() {
      this.autoPlayInterval = setInterval(() => {
        this.goToSlide(this.getNextIndex());
      }, 3000);
    }
  }
  
  // Initialize AOS for scroll animations
  document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
    
    // Initialize carousel
    new ImageCarousel();
  });

  document.addEventListener('DOMContentLoaded', function() {
    const counters = document.querySelectorAll(".counter");
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCounterAnimation(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
  
    counters.forEach((counter) => {
      counter.innerText = "0";
      observer.observe(counter);
    });
  
    function startCounterAnimation(counter) {
      const target = +counter.getAttribute("data-target");
      let count = 0;
      const duration = 2000; // ms
      const steps = 60;
      const increment = target / steps;
      const interval = duration / steps;
  
      const timer = setInterval(() => {
        count += increment;
        if (count >= target) {
          counter.innerText = `${target}+`;
          clearInterval(timer);
        } else {
          counter.innerText = `${Math.ceil(count)}+`;
        }
      }, interval);
    }
  });




// function toggleServices() {
//   var hiddenServices = document.querySelectorAll('.whole-box.hidden, .whole-box.visible');
//   var button = document.querySelector('.more-button a');

//   if (button.textContent === "Load More") {
//       hiddenServices.forEach(service => {
//           service.classList.remove('hidden');
//           service.classList.add('visible');
//       });
//       button.textContent = "Show Less";
//   } else {
//       hiddenServices.forEach(service => {
//           service.classList.remove('visible');
//           service.classList.add('hidden');
//       });
//       button.textContent = "Load More";
//   }
// }




// function showMoreServices() {
//   var hiddenServices = document.querySelectorAll('.hidden');
//   for (var i = 0; i < hiddenServices.length; i++) {
//     hiddenServices[i].classList.remove('hidden');
//   }
//   document.querySelector('.more-button').style.display = 'none';
// }





// industries


document.addEventListener('DOMContentLoaded', () => {
    const slidesData = [
      { src: './images/mining.jpeg', industry: 'Mining Industry', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
      { src: './images/manufacturing.jpeg', industry: 'Manufacturing', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
      { src: './images/textile.jpeg', industry: 'Textiles', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
      { src: './images/it.jpeg', industry: 'IT Industry', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
      { src: './images/pharma.jpeg', industry: 'Pharmaceutical', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
      { src: './images/chemicals.jpeg', industry: 'Chemicals', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
      { src: './images/food.jpeg', industry: 'Food & Beverages', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
      { src: './images/retail.jpeg', industry: 'Retail', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' }
    ];
  
    const carouselTrack = document.querySelector('.carousel-track');
  
    const createSlide = ({ src, industry, description }) => {
      const slideElement = document.createElement('div');
      slideElement.className = 'slide';
  
      const slideImageDiv = document.createElement('div');
      slideImageDiv.className = 'slide-image';
  
      const imgElement = document.createElement('img');
      imgElement.src = src;
      imgElement.alt = `${industry} image`;
  
      const overlayElement = document.createElement('div');
      overlayElement.className = 'second-overlay';
      overlayElement.textContent = description;
  
      const industryElement = document.createElement('div');
      industryElement.className = 'industry-name';
      industryElement.textContent = industry;
  
      slideImageDiv.append(imgElement, overlayElement);
      slideElement.append(slideImageDiv, industryElement);
  
      return slideElement;
    };
  
    const populateCarouselTrack = (slides) => {
      const fragment = document.createDocumentFragment();
      slides.forEach(slide => fragment.appendChild(createSlide(slide)));
      slides.forEach(slide => fragment.appendChild(createSlide(slide)));
  
      carouselTrack.appendChild(fragment);
  
      const slideWidth = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--slide-width'));
      const gapWidth = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--gap-width'));
      const totalWidth = (slideWidth + gapWidth) * slides.length;
      const duplicatedTotalWidth = totalWidth * 2;
      const halfTotalWidth = duplicatedTotalWidth / 2;
  
      carouselTrack.style.setProperty('--total-width', `${halfTotalWidth}px`);
  
      const baseDuration = 60;
      const baseWidth = 5000;
      const scrollDuration = (halfTotalWidth / baseWidth) * baseDuration;
  
      carouselTrack.style.setProperty('--scroll-duration', `${scrollDuration}s`);
    };
  
    populateCarouselTrack(slidesData);
  });




  // services


function showMoreServices() {
    var hiddenServices = document.querySelectorAll('.hidden');
    for (var i = 0; i < hiddenServices.length; i++) {
      hiddenServices[i].classList.remove('hidden');
    }
    document.querySelector('.more-button').style.display = 'none';
  }




  // testimonials

  $(document).ready(function() {
    const swiper = new Swiper('.swiper-container', {
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        keyboard: {
            enabled: true,
            onlyInViewport: true,
        },
        navigation: {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev"
            },
        effect: 'slide',
    });
    
    });




     
