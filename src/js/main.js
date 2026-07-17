document.addEventListener('DOMContentLoaded', () => {
  // Animated Counters
  const counterElements = document.querySelectorAll('.counter-value');
  
  const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const isDecimal = target % 1 !== 0;
    const duration = 2000; // ms
    const startTime = performance.now();
    
    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = easeOut * target;
      
      if (isDecimal) {
        el.innerText = current.toFixed(1);
      } else {
        el.innerText = Math.floor(current);
      }
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.innerText = target + (el.getAttribute('data-suffix') || '');
      }
    };
    
    requestAnimationFrame(updateCounter);
  };

  // Intersection Observer for animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('animate-on-scroll')) {
          entry.target.classList.add('animate-fade-in');
          observer.unobserve(entry.target);
        }
        
        if (entry.target.classList.contains('stats-section')) {
          counterElements.forEach(el => animateCounter(el));
          observer.unobserve(entry.target);
        }
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-on-scroll, .stats-section').forEach(el => {
    observer.observe(el);
  });
  
  // Mobile Menu Toggle
  setTimeout(() => {
    const header = document.querySelector('app-header');
    if (header) {
      const toggle = header.querySelector('.mobile-menu-toggle');
      const nav = header.querySelector('.desktop-nav');
      if (toggle && nav) {
        toggle.addEventListener('click', () => {
          if (nav.style.display === 'block') {
            nav.style.display = 'none';
          } else {
            nav.style.display = 'block';
            nav.style.position = 'absolute';
            nav.style.top = '100%';
            nav.style.left = '0';
            nav.style.width = '100%';
            nav.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
            nav.style.padding = '1rem';
            nav.style.borderBottom = '1px solid var(--color-border)';
            nav.style.zIndex = '999';
            
            // Stack items vertically
            const ul = nav.querySelector('ul');
            if (ul) {
              ul.style.flexDirection = 'column';
              ul.style.alignItems = 'center';
            }
          }
        });
      }
    }
  }, 100); // Small delay to let Web Component render
});
