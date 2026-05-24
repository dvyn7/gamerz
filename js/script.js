document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.nav');
  
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
    
    document.addEventListener('click', (e) => {
      if (!toggle.contains(e.target) && !nav.contains(e.target)) {
        nav.classList.remove('open');
      }
    });
  }

  // Scroll reveal
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.classList.contains('stagger-children')) {
          entry.target.classList.add('visible');
        }
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in, .fade-in-left, .stagger-children').forEach((el) => {
    observer.observe(el);
  });

  // Header shadow on scroll
  const header = document.querySelector('.header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
      header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)';
    } else {
      header.style.boxShadow = 'none';
    }
    lastScroll = currentScroll;
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        nav.classList.remove('open');
      }
    });
  });

  // Add to cart animation
  document.querySelectorAll('.product-btn').forEach((btn) => {
    btn.addEventListener('click', function() {
      const originalText = this.textContent;
      this.textContent = 'Добавлено!';
      this.style.background = '#059669';
      this.style.borderColor = '#059669';
      this.style.color = '#fff';
      setTimeout(() => {
        this.textContent = originalText;
        this.style.background = '';
        this.style.borderColor = '';
        this.style.color = '';
      }, 1500);
    });
  });

  // Stat counter animation
  const statValues = document.querySelectorAll('.hero-stat-value');
  
  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const value = target.textContent.replace(/[^0-9]/g, '');
        if (value) {
          let current = 0;
          const increment = Math.ceil(parseInt(value) / 60);
          const timer = setInterval(() => {
            current += increment;
            if (current >= parseInt(value)) {
              current = parseInt(value);
              clearInterval(timer);
            }
            target.textContent = current + (target.textContent.includes('+') ? '+' : '');
          }, 25);
        }
        statObserver.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  statValues.forEach((stat) => statObserver.observe(stat));
});

// Global handleAddToCart for product pages
function handleAddToCart(btn) {
  const originalText = btn.textContent;
  btn.textContent = "Добавлено!";
  btn.style.background = "#059669";
  btn.style.borderColor = "#059669";
  btn.style.color = "#fff";
  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = "";
    btn.style.borderColor = "";
    btn.style.color = "";
  }, 1500);
}
