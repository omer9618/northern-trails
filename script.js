// Northern Trails — Interactive JS

window.addEventListener('DOMContentLoaded', () => {
  console.log('Welcome to Northern Trails — Your Guide to Northern Pakistan!');

  // Animate cards and gallery items on scroll using IntersectionObserver
  const animatedItems = document.querySelectorAll('.card, .review-card, .gallery-item');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  animatedItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(25px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
  });

  // Explore Now button — scroll to featured section
  const exploreBtn = document.getElementById('exploreBtn');
  if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      const featured = document.querySelector('.featured');
      if (featured) {
        featured.scrollIntoView({ behavior: 'smooth' });
      } else {
        alert('🏔️ Ready to explore Northern Pakistan? Check out Destinations and Gallery!');
      }
    });
  }

  // Dynamic footer year
  const footer = document.querySelector('footer p');
  if (footer) {
    const year = new Date().getFullYear();
    footer.innerText = `© ${year} Northern Trails. Fueled by wanderlust.`;
  }

  // Gallery item click — show location name
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const location = item.querySelector('.overlay')?.innerText || 'this location';
      alert(`📍 ${location} — full travel guide coming soon!`);
    });
  });
});
