document.addEventListener('DOMContentLoaded', function() {
  // FAQ accordion functionality
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
      // Toggle active class on the clicked item
      item.classList.toggle('active');
      
      // Close other open FAQ items
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
        }
      });
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Adjust for sticky nav height
        const navHeight = document.getElementById('sticky-nav').offsetHeight;
        
        window.scrollTo({
          top: targetElement.offsetTop - navHeight - 10,
          behavior: 'smooth'
        });
      }
    });
  });

  // Create placeholder images for testimonials
  const testimonialImgs = document.querySelectorAll('.testimonial-card img');
  testimonialImgs.forEach((img, index) => {
    if (img.src.includes('placeholder')) {
      img.src = `https://via.placeholder.com/300x200/121212/39ff14?text=Testimonio+${index + 1}`;
    }
  });
  
  // Add animation on scroll
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.benefit-box, .testimonial-card, .feature-item');
    
    elements.forEach(element => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenHeight = window.innerHeight;
      
      if (elementPosition < screenHeight * 0.9) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }
    });
  };
  
  // Set initial styles for animation
  document.querySelectorAll('.benefit-box, .testimonial-card, .feature-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'all 0.5s ease';
  });
  
  // Run on page load and scroll
  window.addEventListener('load', animateOnScroll);
  window.addEventListener('scroll', animateOnScroll);

  // Handle sticky navigation
  const stickyNav = document.getElementById('sticky-nav');
  let lastScrollPosition = 0;
  
  window.addEventListener('scroll', () => {
    const currentScrollPosition = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add shadow and background when scrolled
    if (currentScrollPosition > 10) {
      stickyNav.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.7)';
      stickyNav.style.backgroundColor = 'rgba(13, 13, 13, 0.95)';
    } else {
      stickyNav.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
      stickyNav.style.backgroundColor = 'rgba(13, 13, 13, 0.95)';
    }
    
    // Hide/show nav based on scroll direction (optional)
    if (currentScrollPosition > lastScrollPosition && currentScrollPosition > 300) {
      // Scrolling down & not at the top
      stickyNav.style.transform = 'translateY(-100%)';
    } else {
      // Scrolling up or at the top
      stickyNav.style.transform = 'translateY(0)';
    }
    
    lastScrollPosition = currentScrollPosition;
  });
});