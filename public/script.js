// Optional: Add any client-side enhancements here, e.g., form validation
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', (e) => {
      const url = form.repoUrl.value;
      if (!url.startsWith('https://github.com/')) {
        alert('Please enter a valid GitHub repo URL.');
        e.preventDefault();
      }
    });
  }
});