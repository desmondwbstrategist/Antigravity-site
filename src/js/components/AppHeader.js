class AppHeader extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.innerHTML = `
      <header class="app-header">
        <div class="container flex justify-between items-center">
          <a href="/" class="logo flex items-center gap-sm">
            <!-- Using a placeholder logo from ibb.co as requested -->
            <img src="https://i.ibb.co/kszDdD4M/logo.png" alt="Desmond Web Strategist Logo" width="40" height="40" style="object-fit: contain;">
            <span class="logo-text">Desmond Web Strategist</span>
          </a>
          
          <nav class="desktop-nav">
            <ul class="flex gap-md">
              <li><a href="/" class="nav-link">Home</a></li>
              <li><a href="/about.html" class="nav-link">About</a></li>
              <li><a href="/services.html" class="nav-link">Services</a></li>
              <li><a href="/pricing.html" class="nav-link">Pricing</a></li>
              <li><a href="/contact.html" class="nav-link btn btn-primary" style="color: white;">Contact Us</a></li>
            </ul>
          </nav>
          
          <button class="mobile-menu-toggle" aria-label="Toggle menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 12h18M3 6h18M3 18h18"></path>
            </svg>
          </button>
        </div>
      </header>
    `;

    // Add styles for header specific things
    if (!document.getElementById('header-styles')) {
      const style = document.createElement('style');
      style.id = 'header-styles';
      style.textContent = `
        .app-header {
          padding: 1.5rem 0;
          background-color: rgba(10, 10, 10, 0.9);
          backdrop-filter: blur(10px);
          position: sticky;
          top: 0;
          z-index: 1000;
          border-bottom: 1px solid var(--color-border);
        }
        .logo-text {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.25rem;
          color: var(--color-text);
        }
        .nav-link {
          font-weight: 500;
          font-size: 1rem;
        }
        .mobile-menu-toggle {
          display: none;
          background: none;
          border: none;
          color: var(--color-text);
          cursor: pointer;
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none; }
          .mobile-menu-toggle { display: block; }
        }
      `;
      document.head.appendChild(style);
    }
  }
}

customElements.define('app-header', AppHeader);
