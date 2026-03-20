// Simple scroll-based reveal for sections
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fade-in').forEach(section => {
    observer.observe(section);
  });
});
