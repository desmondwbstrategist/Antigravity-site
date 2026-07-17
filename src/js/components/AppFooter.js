class AppFooter extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <footer class="app-footer section">
        <div class="container grid grid-cols-4 gap-md">
          <div class="footer-col md-col-1">
            <h3 class="footer-title">Desmond Web Strategist</h3>
            <p class="footer-text">Helping businesses scale with smart digital systems, beautiful websites, and AI automation.</p>
          </div>
          
          <div class="footer-col">
            <h4 class="footer-subtitle">Quick Links</h4>
            <ul class="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/about.html">About</a></li>
              <li><a href="/services.html">Services</a></li>
              <li><a href="/pricing.html">Pricing</a></li>
              <li><a href="/contact.html">Contact</a></li>
            </ul>
          </div>
          
          <div class="footer-col">
            <h4 class="footer-subtitle">Connect</h4>
            <ul class="footer-links">
              <li><a href="https://www.facebook.com/profile.php?id=61576826547818" target="_blank" rel="noopener noreferrer">Facebook</a></li>
              <li><a href="https://share.google/fHpSxrtxbZGNb1Y3f" target="_blank" rel="noopener noreferrer">Google Business</a></li>
              <li><a href="mailto:Desmondwebstrategist@gmail.com">Email Us</a></li>
            </ul>
          </div>
          
          <div class="footer-col">
            <h4 class="footer-subtitle">Legal</h4>
            <ul class="footer-links">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div class="container footer-bottom flex justify-between items-center">
          <p class="copyright">&copy; ${new Date().getFullYear()} Desmond Web Strategist. All rights reserved.</p>
          <button id="backToTop" class="back-to-top" aria-label="Back to top">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 19V5M5 12l7-7 7 7"></path>
            </svg>
          </button>
        </div>
      </footer>
    `;

    // Add styles for footer specific things
    if (!document.getElementById('footer-styles')) {
      const style = document.createElement('style');
      style.id = 'footer-styles';
      style.textContent = `
        .app-footer {
          background-color: var(--color-surface);
          border-top: 1px solid var(--color-border);
          padding-bottom: var(--spacing-md);
        }
        .footer-title {
          font-size: 1.5rem;
          color: var(--color-text);
          margin-bottom: var(--spacing-sm);
        }
        .footer-subtitle {
          font-size: 1.125rem;
          color: var(--color-text);
          margin-bottom: var(--spacing-sm);
        }
        .footer-text {
          color: var(--color-text-muted);
        }
        .footer-links li {
          margin-bottom: 0.5rem;
        }
        .footer-links a {
          color: var(--color-text-muted);
        }
        .footer-links a:hover {
          color: var(--color-secondary);
        }
        .footer-bottom {
          margin-top: var(--spacing-lg);
          padding-top: var(--spacing-md);
          border-top: 1px solid var(--color-border);
        }
        .back-to-top {
          background-color: var(--color-surface-elevated);
          border: 1px solid var(--color-border);
          color: var(--color-text);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .back-to-top:hover {
          background-color: var(--color-primary);
          border-color: var(--color-primary);
          color: white;
          transform: translateY(-3px);
        }
        .copyright {
          color: var(--color-text-muted);
          font-size: 0.875rem;
        }
      `;
      document.head.appendChild(style);
    }

    // Setup Back to top
    const backToTopBtn = this.querySelector('#backToTop');
    if(backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }
}

customElements.define('app-footer', AppFooter);
