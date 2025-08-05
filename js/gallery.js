// Simple fade-in animation for gallery images
window.addEventListener('load', () => {
  const images = document.querySelectorAll('.gallery-grid img');
  images.forEach((img, i) => {
    img.style.opacity = 0;
    setTimeout(() => {
      img.style.transition = 'opacity 1s ease-in';
      img.style.opacity = 1;
    }, i * 200);
  });
});
