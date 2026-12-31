const themeToggle = document.getElementById('theme-toggle');

if (themeToggle) {
  // Set initial button label on load
  const updateLabel = () => {
    const isDark = document.documentElement.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️ Light' : '🌙 Dark';
  };

  updateLabel();

  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateLabel();
  });
}
