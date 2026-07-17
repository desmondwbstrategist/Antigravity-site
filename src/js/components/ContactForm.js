class ContactFormHandler {
  constructor(formId) {
    this.form = document.getElementById(formId);
    if (!this.form) return;
    
    this.submitBtn = this.form.querySelector('button[type="submit"]');
    this.btnText = this.submitBtn.innerHTML;
    this.formMessage = document.getElementById('form-message');
    
    this.init();
  }

  init() {
    this.form.addEventListener('submit', this.handleSubmit.bind(this));
  }

  async handleSubmit(e) {
    e.preventDefault();
    
    // Client-side validation is handled natively by HTML5 'required' attributes,
    // but we can add custom checks if needed here.
    
    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData.entries());
    
    this.setLoading(true);
    this.showMessage('', ''); // Clear previous messages
    
    try {
      const response = await fetch('https://formspree.io/f/mvzekkog', {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      });
      
      if (response.ok) {
        this.showMessage('Thank you! Your message has been successfully sent. We will get back to you shortly.', 'success');
        this.form.reset();
      } else {
        const result = await response.json();
        if (Object.hasOwn(result, 'errors')) {
          const errorMsg = result.errors.map(error => error.message).join(', ');
          this.showMessage(errorMsg, 'error');
        } else {
          this.showMessage('Oops! There was a problem submitting your form. Please try again.', 'error');
        }
      }
    } catch (error) {
      this.showMessage('Oops! There was a network problem. Please check your connection and try again.', 'error');
    } finally {
      this.setLoading(false);
    }
  }

  setLoading(isLoading) {
    if (isLoading) {
      this.submitBtn.disabled = true;
      this.submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
    } else {
      this.submitBtn.disabled = false;
      this.submitBtn.innerHTML = this.btnText;
    }
  }

  showMessage(msg, type) {
    if (!this.formMessage) return;
    
    this.formMessage.textContent = msg;
    this.formMessage.className = 'form-message ' + type;
    
    if (msg) {
      this.formMessage.style.display = 'block';
    } else {
      this.formMessage.style.display = 'none';
    }
  }
}

// Export for module usage, or attach to window for simple script inclusion
window.ContactFormHandler = ContactFormHandler;
